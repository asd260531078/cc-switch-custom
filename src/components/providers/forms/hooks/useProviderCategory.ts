import { useState, useEffect } from "react";
import { presetAtSlot } from "@/config/presetSlots";
import type { ProviderCategory } from "@/types";
import type { AppId } from "@/lib/api";
import { providerPresets } from "@/config/claudeProviderPresets";
import { codexProviderPresets } from "@/config/codexProviderPresets";
import { geminiProviderPresets } from "@/config/geminiProviderPresets";
import { opencodeProviderPresets } from "@/config/opencodeProviderPresets";
import { openclawProviderPresets } from "@/config/openclawProviderPresets";
import { hermesProviderPresets } from "@/config/hermesProviderPresets";
import { zcodeProviderPresets } from "@/config/zcodeProviderPresets";

interface UseProviderCategoryProps {
  appId: AppId;
  selectedPresetId: string | null;
  isEditMode: boolean;
  initialCategory?: ProviderCategory;
}

/**
 * 管理供应商类别状态
 * 根据选择的预设自动更新类别
 */
export function useProviderCategory({
  appId,
  selectedPresetId,
  isEditMode,
  initialCategory,
}: UseProviderCategoryProps) {
  const [category, setCategory] = useState<ProviderCategory | undefined>(
    // 编辑模式：使用 initialCategory
    isEditMode ? initialCategory : undefined,
  );

  useEffect(() => {
    // 编辑模式：只在初始化时设置，后续不自动更新
    if (isEditMode) {
      setCategory(initialCategory);
      return;
    }

    if (selectedPresetId === "custom") {
      setCategory("custom");
      return;
    }

    if (!selectedPresetId) return;

    // 从预设 ID 提取选择编号
    const match = selectedPresetId.match(
      /^(claude|codex|gemini|opencode|openclaw|hermes|zcode)-(\d+)$/,
    );
    if (!match) return;

    const [, type, indexStr] = match;
    const index = parseInt(indexStr, 10);

    if (type === "codex" && appId === "codex") {
      const preset = presetAtSlot(appId, codexProviderPresets, index);
      if (preset) {
        setCategory(
          preset.category || (preset.isOfficial ? "official" : undefined),
        );
      }
    } else if (type === "claude" && appId === "claude") {
      const preset = presetAtSlot(appId, providerPresets, index);
      if (preset) {
        setCategory(
          preset.category || (preset.isOfficial ? "official" : undefined),
        );
      }
    } else if (type === "gemini" && (appId === "gemini" || appId === "agy")) {
      const preset = presetAtSlot(appId, geminiProviderPresets, index);
      if (preset) {
        setCategory(preset.category || undefined);
      }
    } else if (type === "opencode" && appId === "opencode") {
      const preset = presetAtSlot(appId, opencodeProviderPresets, index);
      if (preset) {
        setCategory(preset.category || undefined);
      }
    } else if (type === "openclaw" && appId === "openclaw") {
      const preset = presetAtSlot(appId, openclawProviderPresets, index);
      if (preset) {
        setCategory(preset.category || undefined);
      }
    } else if (type === "hermes" && appId === "hermes") {
      const preset = presetAtSlot(appId, hermesProviderPresets, index);
      if (preset) {
        setCategory(preset.category || undefined);
      }
    } else if (type === "zcode" && appId === "zcode") {
      const preset = presetAtSlot(appId, zcodeProviderPresets, index);
      if (preset) {
        setCategory(preset.category || undefined);
      }
    }
  }, [appId, selectedPresetId, isEditMode, initialCategory]);

  return { category, setCategory };
}
