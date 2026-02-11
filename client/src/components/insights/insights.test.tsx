import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Insights } from "./insights.tsx";

const TEST_INSIGHTS = [
  {
    id: 1,
    brand: 1,
    createdAt: "2024-01-01T00:00:00.000Z",
    text: "Test insight",
  },
  {
    id: 2,
    brand: 2,
    createdAt: "2024-01-02T00:00:00.000Z",
    text: "Another test insight",
  },
];

describe("insights", () => {
  it("renders", () => {
    const { getByText } = render(
      <Insights insights={TEST_INSIGHTS} onDeleteInsight={() => undefined} />,
    );
    expect(getByText(TEST_INSIGHTS[0].text)).toBeTruthy();
  });
});
