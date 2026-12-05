import json
import os
import re
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
INDEX_HTML_PATH = os.path.join(ROOT_DIR, "index.html")
APP_JS_PATH = os.path.join(ROOT_DIR, "app.js")
CLIENTS_JSON_PATH = os.path.join(ROOT_DIR, "clients.json")

REQUIRED_ROOT_FILES = ("index.html", "style.css", "app.js", "clients.json")
REQUIRED_FIELDS = (
    "name",
    "categoryRu",
    "categoryKz",
    "address",
    "rating",
    "whatsapp",
    "accentColor",
    "services",
)

HEX_COLOR_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
WHATSAPP_RE = re.compile(r"^77\d{9}$")
DEV_WHATSAPP_RE = re.compile(r"const\s+DEV_WHATSAPP\s*=\s*['\"]([^'\"]*)['\"]")
LEADING_SLASH_ATTR_RE = re.compile(r"""(?:href|src)\s*=\s*(['"])(/[^'"]*)\1""", re.IGNORECASE)


def load_json_check_duplicates(path):
    """Load JSON file and detect duplicate object keys at any nesting level."""
    duplicate_keys = []

    def check_pairs(pairs):
        seen = set()
        result = {}
        for key, value in pairs:
            if key in seen:
                duplicate_keys.append(key)
            seen.add(key)
            result[key] = value
        return result

    with open(path, "r", encoding="utf-8") as fh:
        data = json.load(fh, object_pairs_hook=check_pairs)

    return data, duplicate_keys


def resolve_rel_path(rel_path):
    """Resolve a project-relative path like ./images/foo.jpg safely."""
    clean = rel_path.lstrip("./").replace("/", os.sep)
    return os.path.join(ROOT_DIR, clean)


def check_root_and_html():
    """Check required root files and ensure index.html has no leading-slash resource paths."""
    errors = []
    for filename in REQUIRED_ROOT_FILES:
        if not os.path.isfile(os.path.join(ROOT_DIR, filename)):
            errors.append(f"Отсутствует обязательный файл: ./{filename}")

    if os.path.isfile(INDEX_HTML_PATH):
        with open(INDEX_HTML_PATH, "r", encoding="utf-8") as fh:
            html_content = fh.read()
        bad_paths = LEADING_SLASH_ATTR_RE.findall(html_content)
        for _, bad_path in bad_paths:
            errors.append(f"В index.html найден путь с ведущим '/': '{bad_path}' (нужен относительный './')")

    return errors


def check_dev_whatsapp():
    """Check DEV_WHATSAPP constant inside ./app.js."""
    if not os.path.isfile(APP_JS_PATH):
        return "ERROR", "Файл ./app.js не найден"

    with open(APP_JS_PATH, "r", encoding="utf-8") as fh:
        content = fh.read()

    match = DEV_WHATSAPP_RE.search(content)
    if not match:
        return "ERROR", "В ./app.js не найдена константа DEV_WHATSAPP"

    value = match.group(1).strip()
    if value == "77XXXXXXXXX":
        return "WARN", "В ./app.js осталась заглушка DEV_WHATSAPP = '77XXXXXXXXX'"
    if not WHATSAPP_RE.match(value):
        return "WARN", f"В ./app.js DEV_WHATSAPP = '{value}' не соответствует формату 11 цифр на 77"

    return "OK", f"DEV_WHATSAPP = '{value}' корректен (11 цифр, начинается с 77)"


def validate_company(slug, client):
    """Validate a single company record and return (fix_errors, is_demo_no_phone)."""
    fix_errors = []
    is_demo_no_phone = False

    if not isinstance(client, dict):
        return ["Запись компании должна быть JSON-объектом"], False

    for field in REQUIRED_FIELDS:
        val = client.get(field)
        if val is None or (isinstance(val, str) and not val.strip()) or (isinstance(val, list) and len(val) == 0):
            fix_errors.append(f"Отсутствует или пусто обязательное поле '{field}'")

    accent = client.get("accentColor", "")
    if isinstance(accent, str) and accent.strip():
        if not HEX_COLOR_RE.match(accent.strip()):
            fix_errors.append(f"Некорректный hex-цвет accentColor: '{accent}' (ожидается #RRGGBB)")

    is_demo = client.get("isDemo") is not False
    whatsapp = str(client.get("whatsapp", "")).strip()
    if whatsapp == "77000000000":
        if is_demo:
            is_demo_no_phone = True
        else:
            fix_errors.append("Режим isDemo=false, но указана заглушка whatsapp='77000000000'")
    elif not WHATSAPP_RE.match(whatsapp):
        fix_errors.append(f"Некорректный whatsapp '{whatsapp}': ожидается 11 цифр на 77 без + и пробелов")

    hero_image = client.get("heroImage")
    if hero_image is not None:
        if not isinstance(hero_image, str) or not hero_image.strip():
            fix_errors.append("Поле heroImage не должно быть пустой строкой")
        elif hero_image.startswith("/"):
            fix_errors.append(f"heroImage начинается с '/': '{hero_image}' (нужен относительный путь './...')")
        elif not os.path.isfile(resolve_rel_path(hero_image)):
            fix_errors.append(f"Файл heroImage не найден на диске: '{hero_image}'")

    services = client.get("services")
    if isinstance(services, list):
        for idx, svc in enumerate(services, start=1):
            if not isinstance(svc, dict):
                fix_errors.append(f"Услуга #{idx} не является объектом")
                continue

            ru_val = str(svc.get("ru", "")).strip()
            kz_val = str(svc.get("kz", "")).strip()
            if not ru_val:
                fix_errors.append(f"Услуга #{idx}: пустое поле 'ru'")
            if not kz_val:
                fix_errors.append(f"Услуга #{idx}: пустое поле 'kz'")
            if "лкп" in kz_val.lower():
                fix_errors.append(f"Услуга #{idx}: найдена аббревиатура 'ЛКП' в kz ('{kz_val}')")

            svc_img = svc.get("image")
            if svc_img is not None and str(svc_img).strip():
                svc_img_str = str(svc_img).strip()
                if svc_img_str.startswith("/"):
                    fix_errors.append(f"Услуга #{idx}: путь image начинается с '/': '{svc_img_str}'")
                elif not os.path.isfile(resolve_rel_path(svc_img_str)):
                    fix_errors.append(f"Услуга #{idx}: файл image не найден на диске: '{svc_img_str}'")

    gallery = client.get("gallery")
    if isinstance(gallery, list) and len(gallery) > 0:
        for idx, item in enumerate(gallery, start=1):
            raw_url = item if isinstance(item, str) else (item.get("url") or item.get("photoUrl") or item.get("src") or "")
            raw_url = str(raw_url).strip()
            if raw_url.startswith("./") and not os.path.isfile(resolve_rel_path(raw_url)):
                fix_errors.append(f"Галерея #{idx}: локальный файл не найден на диске: '{raw_url}'")

    return fix_errors, is_demo_no_phone


def main():
    print("=" * 92)
    print("ПРОВЕРКА ПРОЕКТА ПЕРЕД ДЕПЛОЕМ (SEMEY-AUTO DEMO)")
    print("=" * 92)

    root_errors = check_root_and_html()
    if root_errors:
        for err in root_errors:
            print(f"[FIX] [ROOT/HTML] {err}")
    else:
        print("[OK]  [ROOT/HTML] Обязательные файлы на месте, пути в index.html относительные (./)")

    dev_status, dev_msg = check_dev_whatsapp()
    dev_tag = "[WARN]" if dev_status == "WARN" else ("[FIX]" if dev_status == "ERROR" else "[OK]  ")
    print(f"{dev_tag} [APP.JS]    {dev_msg}")

    if not os.path.isfile(CLIENTS_JSON_PATH):
        print("[FIX] [CLIENTS]   Файл ./clients.json не найден")
        sys.exit(1)

    try:
        clients, dup_keys = load_json_check_duplicates(CLIENTS_JSON_PATH)
    except json.JSONDecodeError as exc:
        print(f"[FIX] [CLIENTS]   Невалидный JSON: {exc}")
        sys.exit(1)

    if not isinstance(clients, dict):
        print("[FIX] [CLIENTS]   Корневой элемент clients.json должен быть объектом {slug: {...}}")
        sys.exit(1)

    json_errors = []
    if dup_keys:
        json_errors.append(f"Дублирующиеся ключи в JSON: {', '.join(dup_keys)}")

    seen_names = {}
    dup_names = []
    for slug, client in clients.items():
        name = str(client.get("name", "")).strip() if isinstance(client, dict) else ""
        if name:
            low = name.lower()
            if low in seen_names:
                dup_names.append(f"'{name}' ({seen_names[low]} и {slug})")
            else:
                seen_names[low] = slug
    if dup_names:
        json_errors.append(f"Повторяющиеся названия компаний: {', '.join(dup_names)}")

    if json_errors:
        for err in json_errors:
            print(f"[FIX] [CLIENTS]   {err}")
    else:
        print(f"[OK]  [CLIENTS]   JSON валиден, дублей ключей и названий нет. Всего студий: {len(clients)}")

    print("\n--- Статус по компаниям ---")
    ready_count = 0
    demo_ok_count = 0
    fix_count = len(root_errors) + len(json_errors) + (1 if dev_status == "ERROR" else 0)
    table_rows = []

    for slug, client in clients.items():
        fix_errors, is_demo_no_phone = validate_company(slug, client)
        name = client.get("name", "-") if isinstance(client, dict) else "-"
        address = client.get("address", "-") if isinstance(client, dict) else "-"
        whatsapp = str(client.get("whatsapp", "-")) if isinstance(client, dict) else "-"

        if fix_errors:
            fix_count += len(fix_errors)
            print(f"[FIX]     {slug} ({name}) -> {'; '.join(fix_errors)}")
        elif is_demo_no_phone:
            demo_ok_count += 1
            print(f"[DEMO OK · контакт из 2ГИС не указан] {slug} ({name})")
        else:
            ready_count += 1
            print(f"[READY]   {slug} ({name})")

        wa_col = f"{whatsapp} (демо-заглушка)" if is_demo_no_phone else whatsapp
        table_rows.append((name, address, wa_col, f"?biz={slug}"))

    print("\n--- Итоговая статистика ---")
    print(f"Всего студий: {len(clients)}")
    print(f"[READY] (полностью готовы со своим номером): {ready_count}")
    print(f"[DEMO OK] (контакт из 2ГИС не указан, заявки идут на DEV_WHATSAPP): {demo_ok_count}")
    print(f"[FIX] (технических ошибок): {fix_count}")

    print("\n--- Таблица для рассылки ---")
    col_widths = [
        max(len("Название"), *(len(r[0]) for r in table_rows)),
        max(len("Адрес"), *(len(r[1]) for r in table_rows)),
        max(len("WhatsApp"), *(len(r[2]) for r in table_rows)),
        max(len("?biz=slug"), *(len(r[3]) for r in table_rows)),
    ]
    header = (
        f"{'Название'.ljust(col_widths[0])} | "
        f"{'Адрес'.ljust(col_widths[1])} | "
        f"{'WhatsApp'.ljust(col_widths[2])} | "
        f"{'?biz=slug'.ljust(col_widths[3])}"
    )
    print(header)
    print("-" * len(header))
    for name, address, wa_col, biz in table_rows:
        print(
            f"{name.ljust(col_widths[0])} | "
            f"{address.ljust(col_widths[1])} | "
            f"{wa_col.ljust(col_widths[2])} | "
            f"{biz.ljust(col_widths[3])}"
        )

    if fix_count > 0:
        sys.exit(1)


if __name__ == "__main__":
    main()
