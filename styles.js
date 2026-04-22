import { useTheme } from './ThemeContext';

export const TYPOGRAPHY = {
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  h1: {
    fontSize: 24,
    fontWeight: '700',
  },
  h2: {
    fontSize: 20,
    fontWeight: '600',
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
  },
  caption: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
};

export const LAYOUT = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 14,
    xl: 16,
    round: 999,
  },
};

export const LOGO_SIZES = {
  small: 32,
  medium: 44,
  large: 80,
  xl: 100,
};

export const useThemedStyles = () => {
  const { colors, isDark } = useTheme();

  const COMPONENTS = {
    card: {
      backgroundColor: colors.card,
      borderRadius: LAYOUT.borderRadius.md,
      padding: LAYOUT.spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    
    button: {
      primary: {
        backgroundColor: colors.primary,
        paddingVertical: LAYOUT.spacing.md,
        paddingHorizontal: LAYOUT.spacing.lg,
        borderRadius: LAYOUT.borderRadius.md,
        alignItems: 'center',
        ...SHADOWS.medium,
      },
      primaryText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
      },
      secondary: {
        backgroundColor: 'transparent',
        paddingVertical: LAYOUT.spacing.md,
        paddingHorizontal: LAYOUT.spacing.lg,
        borderRadius: LAYOUT.borderRadius.md,
        borderWidth: 1,
        borderColor: colors.primary,
        alignItems: 'center',
      },
      secondaryText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '600',
      },
      danger: {
        backgroundColor: colors.danger,
        paddingVertical: LAYOUT.spacing.md,
        paddingHorizontal: LAYOUT.spacing.lg,
        borderRadius: LAYOUT.borderRadius.md,
        alignItems: 'center',
      },
      dangerText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
      },
    },
    
    input: {
      container: {
        backgroundColor: colors.surface,
        borderRadius: LAYOUT.borderRadius.md,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: LAYOUT.spacing.md,
        height: 48,
        justifyContent: 'center',
      },
      field: {
        color: colors.textPrimary,
        fontSize: 14,
      },
      label: {
        ...TYPOGRAPHY.small,
        color: colors.textSecondary,
        marginBottom: LAYOUT.spacing.xs,
      },
    },
    
    badge: {
      container: {
        backgroundColor: `${colors.primary}20`,
        paddingHorizontal: LAYOUT.spacing.sm,
        paddingVertical: LAYOUT.spacing.xs,
        borderRadius: LAYOUT.borderRadius.round,
        alignSelf: 'flex-start',
      },
      text: {
        color: colors.primary,
        fontSize: 10,
        fontWeight: '600',
      },
    },
    
    avatar: {
      container: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.primary,
      },
      text: {
        fontSize: 20,
        color: colors.textPrimary,
      },
    },
    
    header: {
      container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: LAYOUT.spacing.lg,
        paddingVertical: LAYOUT.spacing.md,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      },
      title: {
        ...TYPOGRAPHY.h3,
        color: colors.textPrimary,
      },
    },
    
    bottomNav: {
      container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: colors.background,
        paddingHorizontal: LAYOUT.spacing.sm,
        paddingBottom: 24,
        paddingTop: LAYOUT.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border,
      },
      item: {
        alignItems: 'center',
        gap: LAYOUT.spacing.xs,
        padding: LAYOUT.spacing.sm,
      },
      icon: {
        fontSize: 22,
        color: colors.textSecondary,
      },
      iconActive: {
        color: colors.primary,
      },
      text: {
        ...TYPOGRAPHY.small,
        color: colors.textSecondary,
        fontWeight: '500',
      },
      textActive: {
        color: colors.primary,
      },
    },
  };

  return { colors, COMPONENTS, isDark };
};