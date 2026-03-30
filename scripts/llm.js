// import 'dotenv/config';
import { ChatOpenAI } from '@langchain/openai';
import { HumanMessage } from '@langchain/core/messages';

// 初始化豆包（伪装成 OpenAI）
const chat = new ChatOpenAI({
  apiKey: '99c9329a-fba4-4c6b-b608-239786296406',
  model: 'doubao-seed-2-0-pro-260215',
  configuration: {
    baseURL: 'https://ark.cn-beijing.volces.com/api/v3',
  },
  temperature: 0.7,
});

async function main() {
  console.log('start');
  const res = await chat.invoke([
    new HumanMessage('介绍一下LangChain能做什么'),
  ]);

  console.log(res.content);
}

main();
