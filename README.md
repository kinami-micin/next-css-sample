# next-css-sample

## プロジェクトの目的

このプロジェクトは、テーブルの下部を隠し、「すべて表示／閉じる」ボタンでテーブル全体の表示・非表示を切り替えるUIサンプルを提示することを目的としています。

![next-css-sample](./docs/images/next-css-sample.png)

## 使用技術

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## コードのポイント

- テーブル下部を `mask-image` と `overflow-hidden` でグラデーション状に隠し、ボタンで高さ制限のON/OFFを切り替えています。
- ボタンは横幅いっぱい・角丸・ボーダー付きで、押すたびに「すべて表示」と「閉じる」がトグルします。
- クライアントコンポーネント（`"use client"`）として実装し、`useState` で表示状態を管理しています。
- Tailwind CSSのユーティリティクラスでデザインを簡潔に記述しています。

1.  **高さの固定と`overflow-hidden`**: 外側の`div`で高さを600pxに固定し、`overflow-hidden`を設定することで、テーブル全体がその高さに収まるように「切り取られます」。
2.  **`mask-image`によるグラデーション**: `mask-image`プロパティは、要素の可視領域を定義します。`linear-gradient`を使って上から80%は完全に可視（`black`）、そこから下20%は徐々に不可視（`transparent`）になるグラデーションを適用します。これにより、テーブルの下端が自然にフェードアウトするような視覚効果が生まれます。


---

開発サーバー起動:

```bash
npm run dev
# または
yarn dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて動作を確認できます。
