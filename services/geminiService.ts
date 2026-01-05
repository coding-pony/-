
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateProjectBreakdown(projectName: string) {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `你是一个资深的建筑工程管理专家。请为项目 "${projectName}" 生成一个标准化的三级WBS（工作分解结构）。
      输出格式必须为 JSON，包含项目、阶段和子任务。任务应包含预估的开始日期和结束日期（格式YYYY-MM-DD）。
      请使用中文输出。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            children: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  type: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  children: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        name: { type: Type.STRING },
                        startDate: { type: Type.STRING },
                        endDate: { type: Type.STRING },
                        progress: { type: Type.NUMBER }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  }

  async analyzeProjectData(data: any) {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `请基于以下项目数据，生成一份针对项目经理的精炼分析简报：
      1. 进度是否正常？
      2. 资源/人力是否存在瓶颈？
      3. 对未来一周的建议。
      
      数据：${JSON.stringify(data)}`,
    });
    return response.text;
  }
}

export const geminiService = new GeminiService();
