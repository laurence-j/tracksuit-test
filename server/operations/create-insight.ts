import type { Insight } from "$models/insight.ts";
import type { HasDBClient } from "../shared.ts";
import * as insightsTable from "$tables/insights.ts";

type Input = HasDBClient & {
  brand: number;
  text: string;
};

export default (input: Input): Insight => {
  console.log("Creating insight");

  const createdAt = new Date();

  input.db.exec(insightsTable.insertStatement({
    brand: input.brand,
    createdAt: createdAt.toISOString(),
    text: input.text,
  }));

  const id = Number(input.db.lastInsertRowId);

  const result: Insight = {
    id,
    brand: input.brand,
    createdAt,
    text: input.text,
  };

  console.log("Created insight:", result);
  return result;
};
