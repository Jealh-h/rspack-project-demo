import { baseFetch } from '../../utils/service/base';
import config from './config';

/**
 * 股票行情数据实体（对应接口 f 字段）
 */
export interface StockQuoteItem {
  /** 1: 市场类型 */
  f1: number;
  /** 2: 最新价 */
  f2: number;
  /** 3: 涨跌幅(%) */
  f3: number;
  /** 4: 涨跌额 */
  f4: number;
  /** 5: 成交量(手) */
  f5: number;
  /** 6: 成交额(元) */
  f6: number;
  /** 7: 振幅(%) */
  f7: number;
  /** 8: 最高 */
  f8: number;
  /** 9: 最低 */
  f9: number;
  /** 10: 今开 */
  f10: number;
  /** 12: 股票代码 */
  f12: string;
  /** 13: 昨收 */
  f13: number;
  /** 14: 股票名称 */
  f14: string;
  /** 18: 换手率(%) */
  f18: number;
  /** 19: 市盈率(TTM) */
  f19: number;
  /** 22: 量比 */
  f22: number;
  /** 30: 委差 */
  f30: number;
  /** 31: 卖1 */
  f31: number;
  /** 32: 买1 */
  f32: number;
  /** 88: 涨速 */
  f88: number;
  /** 100: 行业板块 */
  f100: string;
  /** 112: 市净率 */
  f112: number;
  /** 125: 涨停价 */
  f125: number;
  /** 139: 主力净流入(万) */
  f139: number;
  /** 148: 流通市值(亿) */
  f148: number;
  /** 152: 市盈率(静) */
  f152: number;
  /** 153: 市盈率(动) */
  f153: number;
}

/**
 * 语义化实体（业务代码用这个）
 */
export interface Stock {
  marketType: number;
  price: number;
  changePercent: number;
  change: number;
  volume: number;
  amount: number;
  amplitude: number;
  high: number;
  low: number;
  open: number;
  code: string;
  preClose: number;
  name: string;
  turnoverRate: number;
  peTtm: number;
  volumeRatio: number;
  orderDiff: number;
  ask1: number;
  bid1: number;
  riseSpeed: number;
  industry: string;
  pb: number;
  limitUp: number;
  mainInflow: number;
  circulatingMarketCap: number;
  peStatic: number;
  peDynamic: number;
}

/**
 * 字段映射配置
 */
const stockFieldMap: Record<keyof Stock, keyof StockQuoteItem> = {
  marketType: 'f1',
  price: 'f2',
  changePercent: 'f3',
  change: 'f4',
  volume: 'f5',
  amount: 'f6',
  amplitude: 'f7',
  high: 'f8',
  low: 'f9',
  open: 'f10',
  code: 'f12',
  preClose: 'f13',
  name: 'f14',
  turnoverRate: 'f18',
  peTtm: 'f19',
  volumeRatio: 'f22',
  orderDiff: 'f30',
  ask1: 'f31',
  bid1: 'f32',
  riseSpeed: 'f88',
  industry: 'f100',
  pb: 'f112',
  limitUp: 'f125',
  mainInflow: 'f139',
  circulatingMarketCap: 'f148',
  peStatic: 'f152',
  peDynamic: 'f153',
};

/**
 * 转换函数：原始 f 字段 → 语义化 Stock
 */
export function transformStockData(raw: StockQuoteItem): Stock {
  const result = {} as Record<keyof Stock, string | number>;
  (Object.keys(stockFieldMap) as Array<keyof Stock>).forEach(key => {
    const rawKey = stockFieldMap[key];
    result[key] = raw[rawKey];
  });
  return result as Stock;
}

export type stockListResponse = {
  data: {
    diff: Array<Partial<StockQuoteItem>>;
  };
};

export const getStockList = async (
  stockSecIds: string[],
): Promise<stockListResponse> => {
  const response = await baseFetch(`${config.baseUrl}`, {
    method: 'GET',
    body: {
      secids: stockSecIds.join(','),
    },
  });
  return response.json();
};
