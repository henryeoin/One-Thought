export const colors = {
    background: "#f4f7ef",
    foreground: "#173b2c",
    card: "#ffffff",
    muted: "#e8eee2",
    mutedForeground: "#718075",
    primary: "#173b2c",
    accent: "#c5d873",
    border: "rgba(23, 59, 44, 0.12)",
    success: "#3d8b5b",
    destructive: "#dc2626",
    subscription: "#8fd1bd",
} as const;

export const spacing = {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    11: 44,
    12: 48,
    14: 56,
    16: 64,
    18: 72,
    20: 80,
    24: 96,
    30: 120,
} as const;

export const components = {
    tabBar: {
        height: spacing[18],
        horizontalInset: spacing[5],
        radius: spacing[8],
        iconFrame: spacing[12],
        itemPaddingVertical: spacing[2],
    },
} as const;

export const theme = {
    colors,
    spacing,
    components,
} as const;