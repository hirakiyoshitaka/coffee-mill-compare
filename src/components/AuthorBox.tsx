import Link from "next/link";

export function AuthorBox() {
  return (
    <aside className="author-box" aria-labelledby="author-box-title">
      <p className="author-box-kicker">このサイトを書いている人</p>
      <h2 id="author-box-title">よんぴー</h2>
      <p>
        家でコーヒーを淹れる道具と豆を、買う前の条件から比べています。体験として書くのは、次の事実だけです。
      </p>
      <ul>
        <li>タイムモア 栗子 S3 を持っていて、1回に約30gを挽き、2〜3杯分にしています。</li>
        <li>エペイオス Essence Go も持っています。書ける実感は「とにかく軽く回る」です。</li>
        <li>珈琲きゃろっとの定期便を約1年続けました。自宅では1日に2杯ほど飲みます。</li>
        <li>珈琲きゃろっとの豆は、運営者の見積もりで1杯あたり約90〜110円です。店の公表価格ではありません。</li>
      </ul>
      <p className="fine">
        手元にない道具と、続けていない定期便は、公式の仕様と公開されている評判のまとめです。使ったふりはしません。
        <Link href="/about" className="text-link">
          運営者情報
        </Link>
      </p>
    </aside>
  );
}
