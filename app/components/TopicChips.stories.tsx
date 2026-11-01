import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TopicChips } from "./TopicChips";

const meta = {
  title: "Components/TopicChips",
  component: TopicChips,
} satisfies Meta<typeof TopicChips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [q, setQ] = useState("");
    return <TopicChips activeQuery={q} onSelect={setQ} />;
  },
};

export const Selected: Story = {
  args: {
    activeQuery: "hutang",
    onSelect: () => {},
  },
};

export const AsLinks: Story = {
  args: {
    activeQuery: "",
  },
};
