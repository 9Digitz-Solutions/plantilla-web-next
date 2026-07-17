"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  Portal,
  Switch,
  Button,
  VStack,
  HStack,
  Text,
  Box,
  CloseButton,
} from "@chakra-ui/react";

import { useCookieConsent } from "./CookieProvider";
import { CookiePreferences } from "./cookieTypes";

export default function CookiePreferencesModal() {
  const t = useTranslations("cookies");

  const {
    preferences,
    savePreferences,
    isPreferencesOpen,
    closePreferences,
  } = useCookieConsent();

  const [localPreferences, setLocalPreferences] =
    useState<CookiePreferences>(preferences);

  useEffect(() => {
    setLocalPreferences(preferences);
  }, [preferences]);

  const toggle = (
    key: keyof Omit<CookiePreferences, "necessary">
  ) => {
    setLocalPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    savePreferences(localPreferences);
    closePreferences();
  };

  return (
    <Dialog.Root
      open={isPreferencesOpen}
      onOpenChange={(details) => {
        if (!details.open) {
          closePreferences();
        }
      }}
      placement="center"
      size="lg"
    >
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(6px)" />

        <Dialog.Positioner>
          <Dialog.Content borderRadius="2xl">
            <Dialog.Header className="flex items-center justify-between">
              <Dialog.Title>
                {t("preferencesTitle")}
              </Dialog.Title>

              <Dialog.CloseTrigger asChild>
                <CloseButton />
              </Dialog.CloseTrigger>
            </Dialog.Header>

            <Dialog.Body>
              <VStack align="stretch" gap={6}>
                <CookieRow
                  title={t("necessary")}
                  description={t("necessaryDescription")}
                  checked
                  disabled
                />

                <CookieRow
                  title={t("preferences")}
                  description={t("preferencesDescription")}
                  checked={localPreferences.preferences}
                  onChange={() => toggle("preferences")}
                />

                <CookieRow
                  title={t("analytics")}
                  description={t("analyticsDescription")}
                  checked={localPreferences.analytics}
                  onChange={() => toggle("analytics")}
                />

                <CookieRow
                  title={t("marketing")}
                  description={t("marketingDescription")}
                  checked={localPreferences.marketing}
                  onChange={() => toggle("marketing")}
                />
              </VStack>
            </Dialog.Body>

            <Dialog.Footer gap={3}>
              <Button
                variant="outline"
                onClick={closePreferences}
              >
                {t("cancel")}
              </Button>

              <Button
                colorPalette="blue"
                onClick={handleSave}
              >
                {t("save")}
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}

interface CookieRowProps {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: () => void;
}

function CookieRow({
  title,
  description,
  checked,
  disabled = false,
  onChange,
}: CookieRowProps) {
  return (
    <HStack justify="space-between" align="start">
      <Box flex="1">
        <Text fontWeight="600">{title}</Text>

        <Text fontSize="sm" color="gray.500">
          {description}
        </Text>
      </Box>

      <Switch.Root
        checked={checked}
        disabled={disabled}
        onCheckedChange={onChange}
      >
        <Switch.HiddenInput />
        <Switch.Control />
        <Switch.Label />
      </Switch.Root>
    </HStack>
  );
}