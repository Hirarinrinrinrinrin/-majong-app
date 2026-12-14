// 開催区分。年度累計（年間ランキング・役満数・各種ランキング）に入るのは通常開催だけ。
// 合宿はその日単体で表彰するため、開催別アーカイブに「参考成績」として残す。
export const EVENT_TYPES = {
    regular: '通常開催',
    camp: '合宿',
};

export const DEFAULT_EVENT_TYPE = 'regular';

// SQL の集計条件でも使う、年度累計の対象になる区分
export const YEARLY_EVENT_TYPE = 'regular';

export function isValidEventType(type) {
    return Object.prototype.hasOwnProperty.call(EVENT_TYPES, type);
}
