import {
  prompt1_origin,
  prompt2_clarification,
  prompt3_1_codeAnalysis,
  prompt3_2_wuxiaSetting,
  prompt3_3_plotDesign,
  prompt3_4_commentGenerator,
} from "./prompt.js";
import { z } from "zod";
import { StructuredOutputParser } from "langchain/output_parsers";
import { Ollama } from "@langchain/ollama";

// 初始化模型
const llm = new Ollama({
  model: "qwen2.5:7b",
  temperature: 1.5, // 高温，降低概论，提高多样性
  frequency_penalty: 1, // 降低已出现token的再次出现概率，增加表达方式多样性
  verbose: true, // 打印模型输出
});

// 创建输出解析器
// fromZodSchema 是一个静态工厂方法，用于创建一个 StructuredOutputParser 实例，
// 步骤 2: 使用 fromZodSchema 创建解析器, 接收 Zod Schema 作为参数
const outputParser = StructuredOutputParser.fromZodSchema(
  //步骤 1: 定义 Schema
  //2、z.object({}) 定义了输出数据的结构，使用 Zod 的 schema 来描述期望的输出格式。
  z.object({
    code: z.string().describe("拥有武侠风格注释的完整代码"),
  })
);

// 最后一步的 runnable   --结构化输出
async function runnableOutputParser(input) {
  // 步骤 4: 解析 LLM 的响应  解析输出以获取纯代码内容（解析 LLM 的响应，提取结构化数据。）

  // input.annotatedCode = '{"code": "// 江湖第一剑法\\nfunction..."}';
  const parsed = await outputParser.parse(input.annotatedCode);
  //parsed = { code: "// 江湖第一剑法\nfunction..." }

  // 确保返回的代码是字符串
  if (typeof parsed.code !== "string") {
    throw new Error("Invalid output format: code must be a string");
  }

  return parsed.code;
}

export const chain1 = [
  {
    //本轮流程
    // annotatedCode 是输出字段名（会出现在下一步的 input.annotatedCode 中）
    annotatedCode: (input) =>
      //步骤 2.1: prompt1_origin 是一个模板
      //步骤 2.2: .pipe(llm) 将模板连接到 LLM
      //步骤 2.3: .invoke({ code: ..., format_instructions: ... })：执行调用，传入变量填充模板
      prompt1_origin.pipe(llm).invoke({
        code: input.code,
        //步骤 3: 生成格式指令（用于 prompt）：将 Zod Schema 转换成文本指令，插入到提示词中，指导 LLM 按结构化格式输出。
        format_instructions: outputParser.getFormatInstructions(),
        // 步骤 2.4: .invoke执行完后，/*  */LLM 处理填充后的 prompt，返回响应
        // 输出类似：
        // "请按照以下 JSON 格式输出：
        //  {
        //    \"code\": \"拥有武侠风格注释的完整代码\"
        //  }"
      }),
  },
  // 步骤 5: 返回的结果会被放在 input.annotatedCode 中，传递给下一个步骤（runnableOutputParser）
  runnableOutputParser,
];

export const chain2 = [
  {
    annotatedCode: (input) =>
      prompt2_clarification.pipe(llm).invoke({
        code: input.code,
        format_instructions: outputParser.getFormatInstructions(),
      }),
  },
  runnableOutputParser,
];

// 构建处理链
export const chain3 = [
  {
    code: (input) => input.code,
    analysis: async (input) => {
      const response = await prompt3_1_codeAnalysis
        .pipe(llm)
        .invoke({ code: input.code });
      return response;
    },
  },
  {
    code: (input) => input.code,
    setting: async (input) => {
      const response = await prompt3_2_wuxiaSetting
        .pipe(llm)
        .invoke({ analysis: input.analysis });
      return response;
    },
  },
  {
    code: (input) => input.code,
    plot: async (input) => {
      const response = await prompt3_3_plotDesign
        .pipe(llm)
        .invoke({ setting: input.setting });
      return response;
    },
  },
  {
    annotatedCode: async (input) => {
      return prompt3_4_commentGenerator.pipe(llm).invoke({
        plot: input.plot,
        code: input.code,
        format_instructions: outputParser.getFormatInstructions(),
      });
    },
  },
  runnableOutputParser,
];
