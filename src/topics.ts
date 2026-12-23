export const topics = {
  mind: "心智与学习", methods: "数学与推理", nature: "自然与生命",
  tech: "技术与工程", society: "社会与制度", business: "经济与管理", culture: "人文与艺术"
} as const;
export type Topic = keyof typeof topics;
