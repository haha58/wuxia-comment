import { processCodeFile, cli } from "./processCodeFile.js";
import { RunnableSequence } from "@langchain/core/runnables";
import { chain1, chain2, chain3 } from "./chain.js";

const { whichChain, filePath } = cli();

//1、从命令行参数获取 whichChain 和 filePath
// 例如：node index.js 1 example.js
// whichChain = "1", filePath = "example.js"
const chain = [chain1, chain2, chain3][whichChain - 1];
// 2、根据 whichChain 选择对应的 chain
// whichChain = "1" → chain = chain1
// whichChain = "2" → chain = chain2
// whichChain = "3" → chain = chain3

// 3、将 chain 转换为可执行的 RunnableSequence
const runnable = RunnableSequence.from(chain);

// 4、使用 runnable 处理文件
// processCodeFile(filePath, runnable) 处理代码文件，filePath 是文件路径，runnable 是可执行的 RunnableSequence
processCodeFile(filePath, runnable);
