/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておくプラン（松崎町のポータルサイトの1名の料金（税込）。税込。すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, desc_ja, desc_en, sort_order) VALUES
    ('standard', 'washitsu', 8800, '通常プラン 1泊2食付き', 'Standard plan with dinner and breakfast',
      '獲れたての海の幸と自家栽培の野菜を使ったご夕食と、ご朝食付きのプランです。料金は大人1名の料金です。',
      'Dinner with freshly caught seafood and home-grown vegetables, and breakfast. The price is per adult.', 10),
    ('ise-ebi', 'washitsu', 11000, '伊勢エビパックプラン 1泊2食付き', 'Spiny lobster plan',
      'ご夕食に伊勢海老が付くプランです。料金は大人1名の料金です。',
      'Dinner with spiny lobster. The price is per adult.', 20),
    ('awabi', 'washitsu', 11000, 'アワビの踊り焼きプラン 1泊2食付き', 'Live-grilled abalone plan',
      'ご夕食にアワビの踊り焼きが付くプランです。料金は大人1名の料金です。',
      'Dinner with live-grilled abalone. The price is per adult.', 30),
    ('ebi-awabi', 'washitsu', 12100, 'エビ・アワビプラン 1泊2食付き', 'Lobster and abalone plan',
      'ご夕食に伊勢海老とアワビが付くプランです。料金は大人1名の料金です。',
      'Dinner with spiny lobster and abalone. The price is per adult.', 40)`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  // プランの名前と説明の直し（2026-12-22）。前の文のままの行だけを直す（宿の方が変えた内容は上書きしない）
  `UPDATE plans SET desc_ja = '獲れたての海の幸と自家栽培の野菜のご夕食に、ご朝食が付きます。', desc_en = 'Dinner with freshly caught seafood and home-grown vegetables, plus breakfast.' WHERE id = 'standard' AND desc_ja = '獲れたての海の幸と自家栽培の野菜を使ったご夕食と、ご朝食付きのプランです。料金は大人1名の料金です。'`,
  `UPDATE plans SET name_ja = '伊勢海老プラン 1泊2食付き', name_en = 'Spiny lobster plan with dinner and breakfast' WHERE id = 'ise-ebi' AND name_ja = '伊勢エビパックプラン 1泊2食付き'`,
  `UPDATE plans SET desc_ja = '通常プランのご夕食に、伊勢海老をお付けします。', desc_en = 'The standard plan, with spiny lobster added to dinner.' WHERE id = 'ise-ebi' AND desc_ja = 'ご夕食に伊勢海老が付くプランです。料金は大人1名の料金です。'`,
  `UPDATE plans SET name_ja = 'アワビプラン 1泊2食付き', name_en = 'Abalone plan with dinner and breakfast' WHERE id = 'awabi' AND name_ja = 'アワビの踊り焼きプラン 1泊2食付き'`,
  `UPDATE plans SET desc_ja = '通常プランのご夕食に、アワビをお付けします。', desc_en = 'The standard plan, with abalone added to dinner.' WHERE id = 'awabi' AND desc_ja = 'ご夕食にアワビの踊り焼きが付くプランです。料金は大人1名の料金です。'`,
  `UPDATE plans SET name_ja = '伊勢海老・アワビプラン 1泊2食付き', name_en = 'Spiny lobster and abalone plan with dinner and breakfast' WHERE id = 'ebi-awabi' AND name_ja = 'エビ・アワビプラン 1泊2食付き'`,
  `UPDATE plans SET desc_ja = '通常プランのご夕食に、伊勢海老とアワビの両方をお付けします。', desc_en = 'The standard plan, with both spiny lobster and abalone added to dinner.' WHERE id = 'ebi-awabi' AND desc_ja = 'ご夕食に伊勢海老とアワビが付くプランです。料金は大人1名の料金です。'`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}
