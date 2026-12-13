import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { AboutSection } from "@/components/settings/AboutSection";

const openExternal = vi.hoisted(() => vi.fn());

vi.mock("@tauri-apps/api/app", () => ({
  getVersion: async () => "4.0.5302",
}));
vi.mock("@/contexts/UpdateContext", () => ({
  useUpdate: () => ({}),
}));
vi.mock("@/lib/api", () => ({
  settingsApi: { openExternal },
}));

it("keeps the project and release links in the custom repository and exposes the tutorial", async () => {
  render(<AboutSection isPortable={false} />);
  await screen.findByText("v4.0.5302", { exact: false });

  fireEvent.click(screen.getByRole("button", { name: "settings.github" }));
  fireEvent.click(
    screen.getByRole("button", { name: "settings.releaseNotes" }),
  );
  expect(openExternal.mock.calls).toEqual([
    ["https://github.com/asd260531078/cc-switch-custom"],
    ["https://github.com/asd260531078/cc-switch-custom/releases/tag/v4.0.5302"],
  ]);
  expect(screen.getByRole("button", { name: "tutorial.open" })).toBeVisible();
  expect(
    screen.queryByText(/settings\.(starPrompt|officialWebsite)/),
  ).toBeNull();
});
