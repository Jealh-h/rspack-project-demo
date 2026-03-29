import { useEffect, useState } from 'react';
import { getStockList, StockQuoteItem } from '../../service/stock';
import './index.css';
import { notifyFeishu } from '../../service/feishu';

export default function () {
  const [state, setState] = useState<Partial<StockQuoteItem>[]>();
  const secids = ['0.002131', '1.601868'];

  const getData = async () => {
    const response = await getStockList(secids);
    if (response?.data?.diff) {
      setState(response?.data?.diff);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  const notify2Feishu = async () => {
    const response = await notifyFeishu('Hello, Feishu!');
    console.log('>>> Feishu notification response:', response);
  };

  return (
    <div className="stockList">
      <div onClick={notify2Feishu}>notify</div>
      Stock List:
      {state?.map((item: Record<string, any>) => {
        return (
          <div className="listItem">
            <div className="name">{item.f14}</div>
            <div className="price">{item.f2}</div>
            <div className="rate">{item.f3}</div>
          </div>
        );
      })}
    </div>
  );
}
