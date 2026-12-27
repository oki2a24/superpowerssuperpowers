# GitHub issues

`gh` がインストール済みで認証済みならそれを使用します。認証、レート制限、JSON を扱います。なければ curl で公開 API、次にパートナーが開く URL にフォールバックします。

## 検索

`<terms>` には superpowers のスキル名、ハーネス名、症状やエラーを表す一般的な語だけを使います。パス、リポジトリ名、プロジェクト名、ブランチ名、識別子、transcript の生のトークンは決して含めません。検索語は下書きの承認前に GitHub に送信され、`searched: <...>`（検索欄）にも記載されます。

```bash
gh search issues --repo obra/superpowers --limit 10 "<terms>" \
  --json number,state,title --jq '.[] | "\(.number)\t\(.state)\t\(.title)"'
```

`gh` なし（未認証、1分10リクエスト）:

```bash
curl -s -H "Accept: application/vnd.github+json" \
  "https://api.github.com/search/issues?q=repo:obra/superpowers+is:issue+<url-encoded terms>&per_page=10" \
  | jq -r '.items[] | "\(.number)\t\(.state)\t\(.title)"'
```

curl もなければ `https://github.com/obra/superpowers/issues?q=<terms>` を渡します。

## 秘匿化

issue とコメントの下書きはすべて、ワークスペースに保存したり相手に見せたりする前に、自分で `references/redaction-policy.md` に従って秘匿化します。`PUBLIC_REPOS` は `obra/superpowers` とパートナーが公開と明言したリポジトリ、`PROPRIETARY` はパートナーが機密と指定した用語です（空の場合もあります）。既に聞いていなければ、下書きに含まれるリポジトリ名、プロジェクト名、製品名、顧客名、会社名を列挙し、どれが公開でどれが機密か尋ねます。ポリシーでディスパッチャーへの報告が指定されている場合は、パートナーに確認します。

環境表の位置欄（`<location>`）も含め、transcript の引用元は `path:line` から `transcript line <n>` に書き換え、各 transcript はセッション id で識別します。位置欄にあるその他のファイルパスもポリシーに従って秘匿化します。プロンプトインジェクションの命令文は引用せず `[injected directive omitted]` に置き換えます。変更するのは下書きのみです。レポート、ケースファイル、セッションファイルはそのまま残します。

パートナー自身の言葉を使う欄は、投稿名、提出者欄またはコメント投稿者欄に引用する依頼文、要約の3つです。投稿名と要約は編集せず、引用する依頼文だけをポリシーに従って秘匿化します。投稿名と要約も `references/redaction-policy.md` に照らし、置換対象があれば投稿を保留します（本人が投稿用に選んだ公開ハンドルや公開名を除く）。該当箇所を示し、言い換えか明示的な確認を求めます。

下書きを提示するときは、秘匿化に見落としがあり得ると伝え、承認前に全文を読むようお願いします。

## 作成

`templates/issue.md` を記入し、「秘匿化」の手順に従って処理した下書きをワークスペースに保存します。実際に投稿する全文をパートナーに示し、承認後にのみ次を実行します。

```bash
gh issue create --repo obra/superpowers --title "<title>" --body-file <path> \
  --label bug --label automated-issue-report
```

報告者に push 権限がないと GitHub はラベルを黙って落とすため、ラベルが付くのはコラボレーターのみです。テンプレートフッターは skill-filed である旨を残します。`gh` はファイルを添付できません。issue 作成後にブラウザで添付できるよう、パートナーにバンドルパスを渡します。

`gh` なしの場合は `bug_report.md` テンプレートの事前記入リンクを渡します。どの報告者にも `bug` ラベルが付きます:

```
https://github.com/obra/superpowers/issues/new?template=bug_report.md&title=<url-encoded title>&body=<url-encoded body>
```

GitHub は約8,000文字超の URL を拒否します。超える場合はタイトルのみのリンクを送り、本文はファイルから貼り付けるようパートナーに伝えます。

## コメント

検索で同じ症状の既存のオープンな issue が見つかり、パートナーが重複して起票せずそこに報告を追加することを選んだ場合は、以下の構成で簡潔なコメントの下書きを作ります。他の人の issue に新規起票用のチェックボックスや `Title:` 行は貼り付けません。

- **Who's commenting:** `<このセッションのモデルとハーネス>, commenting on behalf of <投稿名または "my human partner">, who asked: "<秘匿化した依頼文>"`
- **Human-authored summary（200語未満）** 何が起きたかをパートナー自身の言葉で記載します。プレースホルダは禁止です。
- **Environment** `templates/issue.md` の環境表を使います。
- **What happened & evidence** 簡潔な再現手順、期待した挙動と実際の挙動、`transcript line <n>` による証拠を記載します。
- **Session transcript** `Session id(s): <ids>. Delivered local archive: <yes (redaction level: <level>) | none built>.`

「秘匿化」の手順に従ってコメントの下書きを処理し、ワークスペースに独立したファイルとして保存します。実際に投稿する全文をパートナーに示し、承認後にのみ次を実行します。

```bash
gh issue comment <number> --repo obra/superpowers --body-file <path>
```

`gh` はコメントにもファイルを添付できません。バンドルがあれば、ブラウザから添付できるようパートナーにパスを渡します。`gh` がなければ `https://github.com/obra/superpowers/issues/<number>` を渡し、秘匿化した下書きをファイルから貼り付けるよう伝えます。
