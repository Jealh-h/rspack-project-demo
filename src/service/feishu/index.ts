import { baseFetch } from '../../utils/service/base';

export const notifyFeishu = (message: string) => {
  return baseFetch('http://localhost:3000/api/send-to-feishu', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: {
      text: message,
    },
  });
};
