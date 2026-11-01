import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchField } from "./SearchField";

const meta = {
  title: "Components/SearchField",
  component: SearchField,
  args: {
    value: "",
    onChange: () => {},
  },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  render: (args) => {
    const [val, setVal] = useState(args.value);
    return <SearchField {...args} value={val} onChange={setVal} />;
  },
};

export const Typing: Story = {
  args: { value: "hp" },
  render: (args) => {
    const [val, setVal] = useState(args.value);
    return <SearchField {...args} value={val} onChange={setVal} />;
  },
};

export const LongText: Story = {
  args: { value: "hp di-charge jangan sambil dipakai nanti baterainya hamil" },
  render: (args) => {
    const [val, setVal] = useState(args.value);
    return <SearchField {...args} value={val} onChange={setVal} />;
  },
};

export const Sticky: Story = {
  args: { value: "masuk angin", sticky: true },
  render: (args) => {
    const [val, setVal] = useState(args.value);
    return <SearchField {...args} value={val} onChange={setVal} />;
  },
};
