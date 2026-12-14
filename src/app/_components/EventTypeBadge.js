import { EVENT_TYPES } from '@/lib/eventTypes';

// 開催区分のバッジ。合宿は年度累計に入らないので、ひと目で分かる色にする。
// (Tailwind は src/app 配下だけを読むので、色クラスを持つ部品はここに置く)
export default function EventTypeBadge({ type }) {
    if (type === 'camp') {
        return <span className="badge bg-amber-50 text-amber-800 border border-amber-200">{EVENT_TYPES.camp}</span>;
    }
    return <span className="badge bg-white text-gray-500 border border-gray-200">{EVENT_TYPES.regular}</span>;
}
