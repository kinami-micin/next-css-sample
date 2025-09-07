import React from 'react';

const Table = () => {
    return (
        <table className="w-full border border-collapse text-sm">
            <thead className="bg-gray-100">
                <tr>
                    <th className="border px-2 py-1" scope="col">ID</th>
                    <th className="border px-2 py-1" scope="col">商品名</th>
                    <th className="border px-2 py-1" scope="col">価格</th>
                    <th className="border px-2 py-1" scope="col">在庫</th>
                    <th className="border px-2 py-1" scope="col">カテゴリ</th>
                    <th className="border px-2 py-1" scope="col">説明</th>
                </tr>
            </thead>
            <tbody>
                {sampleData.map((item) => (
                    <tr key={item.id}>
                        <td className="border px-2 py-1">{item.id}</td>
                        <td className="border px-2 py-1">{item.name}</td>
                        <td className="border px-2 py-1">{item.price}</td>
                        <td className="border px-2 py-1">{item.stock}</td>
                        <td className="border px-2 py-1">{item.category}</td>
                        <td className="border px-2 py-1">{item.description}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default Table;

// サンプルデータ
export const sampleData = [
  { id: 1, name: 'ワイヤレスイヤホン', price: '5,980円', stock: 150, category: 'オーディオ', description: '高音質で快適なフィット感。ノイズキャンセリング機能付き。' },
  { id: 2, name: 'スマートウォッチ', price: '12,800円', stock: 80, category: 'ウェアラブル', description: '心拍数モニタリング、GPS機能搭載。日常の健康管理に。' },
  { id: 3, name: 'ポータブル充電器', price: '3,450円', stock: 300, category: 'アクセサリー', description: '大容量バッテリーで複数回充電可能。軽量で持ち運びやすい。' },
  { id: 4, name: 'Bluetoothスピーカー', price: '7,200円', stock: 120, category: 'オーディオ', description: 'パワフルなサウンドと防水機能。アウトドアにも最適。' },
  { id: 5, name: 'USB-Cハブ', price: '4,100円', stock: 200, category: 'PC周辺機器', description: '多機能ポートでPCの接続性を拡張。コンパクト設計。' },
  { id: 6, name: 'ウェブカメラ', price: '6,500円', stock: 90, category: 'PC周辺機器', description: 'フルHD画質でクリアな映像。オンライン会議や配信に。' },
  { id: 7, name: 'ゲーミングマウス', price: '8,900円', stock: 70, category: 'ゲーミング', description: '高精度センサーとプログラム可能なボタン。快適な操作性。' },
  { id: 8, name: 'メカニカルキーボード', price: '11,500円', stock: 60, category: 'ゲーミング', description: '打鍵感の良いキースイッチ。RGBバックライト搭載。' },
  { id: 9, name: 'モニターアーム', price: '5,200円', stock: 100, category: 'PC周辺機器', description: 'デスクスペースを有効活用。柔軟な角度調整が可能。' },
  { id: 10, name: 'SSD外付けドライブ', price: '9,900円', stock: 110, category: 'ストレージ', description: '高速データ転送。軽量コンパクトで持ち運びに便利。' },
  { id: 11, name: 'ドキュメントスキャナー', price: '15,000円', stock: 40, category: 'オフィス機器', description: '高速両面スキャン。ペーパーレス化を促進。' },
  { id: 12, name: 'Wi-Fiルーター', price: '7,800円', stock: 130, category: 'ネットワーク', description: '高速通信と広範囲カバー。複数デバイス接続も快適。' },
  { id: 13, name: 'ノイズキャンセリングヘッドホン', price: '18,000円', stock: 50, category: 'オーディオ', description: '周囲の騒音を効果的に遮断。長時間の使用でも快適。' },
  { id: 14, name: 'E-リーダー', price: '10,500円', stock: 75, category: '読書', description: '目に優しいディスプレイ。数千冊の本を保存可能。' },
  { id: 15, name: 'プロジェクター', price: '25,000円', stock: 30, category: '映像機器', description: '大画面で映画やプレゼンを楽しめる。小型で設置も簡単。' },
  { id: 16, name: 'セキュリティカメラ', price: '8,500円', stock: 95, category: '防犯', description: '24時間監視、動体検知機能。スマホで遠隔確認。' },
  { id: 17, name: '電子レンジ', price: '13,000円', stock: 80, category: '家電', description: 'シンプル操作で高機能。料理の時短をサポート。' },
  { id: 18, name: 'コーヒーメーカー', price: '6,000円', stock: 120, category: '家電', description: '挽きたての香りが楽しめる。タイマー機能付き。' },
  { id: 19, name: '電気ケトル', price: '3,500円', stock: 200, category: '家電', description: 'すぐに沸騰、安全機能付き。おしゃれなデザイン。' },
  { id: 20, name: 'ミキサー', price: '7,000円', stock: 90, category: '家電', description: 'パワフルな攪拌力。スムージーや離乳食作りに。' },
  { id: 21, name: 'トースター', price: '4,000円', stock: 150, category: '家電', description: '外はサクッと中はふっくら。焼き色調整機能。' },
  { id: 22, name: '掃除機', price: '15,000円', stock: 70, category: '家電', description: '強力吸引でゴミをしっかりキャッチ。コードレスで便利。' },
  { id: 23, name: 'ドライヤー', price: '8,000円', stock: 110, category: '家電', description: '速乾性抜群。髪に優しいイオン機能付き。' },
  { id: 24, name: '加湿器', price: '5,000円', stock: 130, category: '家電', description: '乾燥対策に。アロマ機能でリラックス空間。' },
  { id: 25, name: '空気清浄機', price: '18,000円', stock: 60, category: '家電', description: '花粉やハウスダストを除去。きれいな空気で快適。' },
  { id: 26, name: '体重計', price: '3,000円', stock: 180, category: '健康器具', description: '高精度センサー。スマホ連携でデータ管理。' },
  { id: 27, name: '血圧計', price: '6,000円', stock: 90, category: '健康器具', description: '自宅で簡単測定。日々の健康チェックに。' },
  { id: 28, name: 'マッサージ器', price: '10,000円', stock: 50, category: '健康器具', description: '首や肩のコリを解消。持ち運びやすいコンパクトサイズ。' },
  { id: 29, name: 'フィットネスバイク', price: '25,000円', stock: 30, category: '健康器具', description: '自宅で手軽に有酸素運動。静音設計。' },
  { id: 30, name: 'ヨガマット', price: '2,500円', stock: 250, category: '健康器具', description: '滑りにくくクッション性抜群。様々なトレーニングに。' },
];