import type { Meta, StoryObj } from "@storybook/react-vite";
import { searchAll } from "~/lib/search";
import { KisahResultCard } from "./SearchResult";

const hpSearch = searchAll("hp");
const makanSearch = searchAll("makan");

const meta = {
  title: "Components/KisahResultCard",
  component: KisahResultCard,
  args: {
    result: hpSearch.kisahResults[0],
  },
} satisfies Meta<typeof KisahResultCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const KisahHitForHp: Story = {
  args: {
    result: hpSearch.kisahResults[0],
  },
};

export const KisahHitForMakan: Story = {
  args: {
    result: makanSearch.kisahResults[0],
  },
};
