import { HomeIcon, ICON_COLORS, UserIcon } from "@/assets/icons";
import {
  Accordion,
  AppModal,
  AppSwitch,
  Avatar,
  Button,
  EmptyState,
  InfoRow,
  Input,
  InputOTP,
  Picker,
  RadioButton,
  RadioGroup,
  SegmentedTabs,
  Skeleton,
  StatCard,
  TabBar,
  Tag,
  TextArea,
  Typography,
} from "@/components";
import Header from "@/components/Header/Header";
import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ─── Color Data ────────────────────────────────────────────────────────────────

const primaryShades = [
  { shade: "50", hex: "#f3f6fa" },
  { shade: "100", hex: "#e1e7f3" },
  { shade: "200", hex: "#c5d0e5" },
  { shade: "300", hex: "#a8b8d8" },
  { shade: "400", hex: "#8ba0cb" },
  { shade: "500", hex: "#5171b1" },
  { shade: "600", hex: "#445e93" },
  { shade: "700", hex: "#364b76" },
  { shade: "800", hex: "#293959" },
  { shade: "900", hex: "#1b263b" },
  { shade: "950", hex: "#101723" },
];

const semanticColorGroups = [
  {
    name: "Danger",
    shades: [
      { shade: "50", hex: "#f7e5e6" },
      { shade: "100", hex: "#f7ced0" },
      { shade: "300", hex: "#e5878b" },
      { shade: "500", hex: "#d94c51" },
      { shade: "700", hex: "#7c1317" },
      { shade: "900", hex: "#280607" },
    ],
  },
  {
    name: "Success",
    shades: [
      { shade: "50", hex: "#e8f7eb" },
      { shade: "100", hex: "#ceeed4" },
      { shade: "300", hex: "#6bcc7f" },
      { shade: "500", hex: "#2e8540" },
      { shade: "700", hex: "#1c5026" },
      { shade: "900", hex: "#091b0d" },
    ],
  },
  {
    name: "Warning",
    shades: [
      { shade: "50", hex: "#ffefd9" },
      { shade: "100", hex: "#ffe4c0" },
      { shade: "300", hex: "#ffc981" },
      { shade: "500", hex: "#ffae42" },
      { shade: "700", hex: "#aa742c" },
      { shade: "900", hex: "#33230d" },
    ],
  },
  {
    name: "Info",
    shades: [
      { shade: "50", hex: "#ecf1fb" },
      { shade: "100", hex: "#dae4f7" },
      { shade: "300", hex: "#84a4e6" },
      { shade: "500", hex: "#4676d9" },
      { shade: "700", hex: "#2f4f91" },
      { shade: "900", hex: "#172748" },
    ],
  },
];

const grayShades = [
  { shade: "50", hex: "#f9f9f9" },
  { shade: "100", hex: "#ebefee" },
  { shade: "200", hex: "#e5e5e5" },
  { shade: "300", hex: "#b9b9b9" },
  { shade: "400", hex: "#abb0af" },
  { shade: "500", hex: "#989e9d" },
  { shade: "600", hex: "#838786" },
  { shade: "700", hex: "#626e6b" },
  { shade: "800", hex: "#3b4b47" },
  { shade: "900", hex: "#27322f" },
];

const miscColors = [
  { name: "misc", hex: "#f9faf7" },
  { name: "medium", hex: "#626e6b" },
  { name: "light", hex: "#989e9d" },
  { name: "dangerT", hex: "#D94C51" },
  { name: "borderDark", hex: "#b9b9b9" },
  { name: "borderLight", hex: "#e5e5e5" },
  { name: "mono-border", hex: "#e4e4e4" },
];

// ─── Layout Helpers ────────────────────────────────────────────────────────────

const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <View className="mb-2">
    <Typography variant="h6" fontWeight="bold" className="text-black mb-1">
      {title}
    </Typography>
    {description && (
      <Typography variant="body3" className="text-medium mb-4">
        {description}
      </Typography>
    )}
    <View className="mt-3">{children}</View>
  </View>
);

const SubSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <View className="mb-6">
    <View className="flex-row items-center gap-2 mb-3">
      <View className="h-px flex-1 bg-gray-100" />
      <Typography
        variant="caption"
        fontWeight="semibold"
        className="text-gray-400 uppercase tracking-widest"
      >
        {title}
      </Typography>
      <View className="h-px flex-1 bg-gray-100" />
    </View>
    {children}
  </View>
);

const Divider = () => <View className="h-2 bg-gray-100 -mx-5 my-8" />;

const ColorSwatch = ({ hex, label }: { hex: string; label: string }) => (
  <View className="items-center gap-1">
    <View
      style={{
        backgroundColor: hex,
        width: 44,
        height: 44,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#e5e5e5",
      }}
    />
    <Typography variant="footer" className="text-gray-500 text-center w-10">
      {label}
    </Typography>
  </View>
);

// ─── Screen ────────────────────────────────────────────────────────────────────

export default function DesignSystemScreen() {
  const [switchSm, setSwitchSm] = useState(false);
  const [switchMd, setSwitchMd] = useState(true);
  const [switchLg, setSwitchLg] = useState(false);
  const [radio1, setRadio1] = useState(true);
  const [radio2, setRadio2] = useState(false);
  const [activeSegment, setActiveSegment] = useState("first");
  const [activeTab, setActiveTab] = useState("overview");
  const [modalVisible, setModalVisible] = useState(false);
  const [pickerValue, setPickerValue] = useState<string | number>("");

  return (
    <SafeAreaView className="flex-1 bg-misc" edges={["top"]}>
      <Header title="Design System" />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Page intro */}
        <View className="px-5 py-4 bg-primary-700">
          <Typography
            variant="body3"
            className="text-primary-200"
            fontWeight="medium"
          >
            Paramount RX
          </Typography>
          <Typography
            variant="h5"
            fontWeight="bold"
            className="text-white mt-1"
          >
            Component Library
          </Typography>
          <Typography variant="body3" className="text-primary-200 mt-1">
            All UI components, colors, and typography in one place.
          </Typography>
        </View>

        <View className="px-5 pt-6">
          {/* ════════════════ COLORS ════════════════ */}
          <Section
            title="Colors"
            description="The application's full color palette including primary, semantic, gray, and utility colors."
          >
            <SubSection title="Primary — Blue">
              <View className="flex-row flex-wrap gap-2">
                {primaryShades.map(({ shade, hex }) => (
                  <ColorSwatch key={shade} hex={hex} label={shade} />
                ))}
              </View>
            </SubSection>

            {semanticColorGroups.map(({ name, shades }) => (
              <SubSection key={name} title={name}>
                <View className="flex-row flex-wrap gap-2">
                  {shades.map(({ shade, hex }) => (
                    <ColorSwatch key={shade} hex={hex} label={shade} />
                  ))}
                </View>
              </SubSection>
            ))}

            <SubSection title="Gray Scale">
              <View className="flex-row flex-wrap gap-2">
                {grayShades.map(({ shade, hex }) => (
                  <ColorSwatch key={shade} hex={hex} label={shade} />
                ))}
              </View>
            </SubSection>

            <SubSection title="Misc / Utility">
              <View className="flex-row flex-wrap gap-3">
                {miscColors.map(({ name, hex }) => (
                  <View key={name} className="items-center gap-1">
                    <View
                      style={{
                        backgroundColor: hex,
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: "#e5e5e5",
                      }}
                    />
                    <Typography
                      variant="footer"
                      className="text-gray-500 text-center"
                      style={{ width: 60 }}
                    >
                      {name}
                    </Typography>
                  </View>
                ))}
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ TYPOGRAPHY ════════════════ */}
          <Section
            title="Typography"
            description="Headings use Figtree. Body text uses Manrope. Five font weights are available."
          >
            <SubSection title="Headings (Figtree)">
              <View className="gap-4">
                {(
                  [
                    { v: "h1", size: "60px" },
                    { v: "h2", size: "56px" },
                    { v: "h3", size: "48px" },
                    { v: "h4", size: "40px" },
                    { v: "h5", size: "32px" },
                    { v: "h6", size: "24px" },
                  ] as const
                ).map(({ v, size }) => (
                  <View
                    key={v}
                    className="flex-row items-center justify-between gap-2"
                  >
                    <Typography
                      variant={v as any}
                      fontWeight="semibold"
                      className="flex-1"
                      numberOfLines={1}
                    >
                      Heading
                    </Typography>
                    <View className="items-end">
                      <Typography
                        variant="caption"
                        fontWeight="semibold"
                        className="text-primary-500"
                      >
                        {v}
                      </Typography>
                      <Typography variant="footer" className="text-gray-400">
                        {size}
                      </Typography>
                    </View>
                  </View>
                ))}
              </View>
            </SubSection>

            <SubSection title="Body (Manrope)">
              <View className="gap-4">
                {(
                  [
                    {
                      v: "body1",
                      size: "18px",
                      sample: "Body large text — regular reading",
                    },
                    {
                      v: "body2",
                      size: "16px",
                      sample: "Body default text — standard UI",
                    },
                    {
                      v: "body3",
                      size: "14px",
                      sample: "Body small text — labels and helpers",
                    },
                    {
                      v: "caption",
                      size: "12px",
                      sample: "Caption — hints and metadata",
                    },
                    {
                      v: "footer",
                      size: "10px",
                      sample: "Footer — smallest text, tab labels",
                    },
                  ] as const
                ).map(({ v, size, sample }) => (
                  <View
                    key={v}
                    className="flex-row items-start justify-between gap-3"
                  >
                    <Typography
                      variant={v as any}
                      className="flex-1 text-black"
                    >
                      {sample}
                    </Typography>
                    <View className="items-end shrink-0">
                      <Typography
                        variant="caption"
                        fontWeight="semibold"
                        className="text-primary-500"
                      >
                        {v}
                      </Typography>
                      <Typography variant="footer" className="text-gray-400">
                        {size}
                      </Typography>
                    </View>
                  </View>
                ))}
              </View>
            </SubSection>

            <SubSection title="Font Weights">
              <View className="gap-3 bg-white border border-gray-100 rounded-lg p-4">
                {(
                  [
                    "regular",
                    "medium",
                    "semibold",
                    "bold",
                    "extrabold",
                  ] as const
                ).map((w) => (
                  <View
                    key={w}
                    className="flex-row items-center justify-between"
                  >
                    <Typography
                      variant="body2"
                      fontWeight={w}
                      className="flex-1"
                    >
                      The quick brown fox
                    </Typography>
                    <Typography variant="caption" className="text-gray-400">
                      {w}
                    </Typography>
                  </View>
                ))}
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ BUTTONS ════════════════ */}
          <Section
            title="Buttons"
            description="Seven variants and four sizes. Supports loading, disabled, and icon states."
          >
            <SubSection title="Variants">
              <View className="gap-3">
                <Button variant="default">Default</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="white">White</Button>
                <View className="flex-row gap-4 items-center">
                  <Button variant="link">Link</Button>
                  <Button variant="danger-link">Danger Link</Button>
                </View>
              </View>
            </SubSection>

            <SubSection title="Sizes">
              <View className="gap-3">
                <Button size="lg">Large (lg)</Button>
                <Button size="md">Medium (md)</Button>
                <Button size="sm">Small (sm)</Button>
                <Button size="xs">Extra Small (xs)</Button>
              </View>
            </SubSection>

            <SubSection title="States">
              <View className="gap-3">
                <Button loading>Loading State</Button>
                <Button disabled>Disabled State</Button>
                <Button variant="outline" loading>
                  Outline Loading
                </Button>
                <Button variant="default" leftIcon={<HomeIcon color="#fff" />}>
                  With Left Icon
                </Button>
                <Button
                  variant="outline"
                  rightIcon={<UserIcon color={ICON_COLORS.primary} />}
                >
                  With Right Icon
                </Button>
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ FORM INPUTS ════════════════ */}
          <Section
            title="Form Inputs"
            description="Text inputs, textarea, dropdown picker, and OTP entry."
          >
            <SubSection title="Text Input — Sizes">
              <View className="gap-4">
                <Input inputSize="lg" placeholder="Large (lg)" label="Large" />
                <Input
                  inputSize="md"
                  placeholder="Medium (md)"
                  label="Medium"
                />
                <Input inputSize="sm" placeholder="Small (sm)" label="Small" />
                <Input
                  inputSize="xs"
                  placeholder="Extra Small (xs)"
                  label="Extra Small"
                />
              </View>
            </SubSection>

            <SubSection title="Text Input — States">
              <View className="gap-4">
                <Input label="Default" placeholder="Enter something..." />
                <Input
                  label="With asterisk"
                  placeholder="Required field"
                  addAsterisk
                  required
                />
                <Input
                  label="Error state"
                  placeholder="Invalid value"
                  isError
                  errorMessage="This field has an error"
                />
                <Input
                  label="Disabled"
                  placeholder="Cannot edit"
                  disabled
                  value="Read-only value"
                />
                <Input
                  label="Password"
                  placeholder="Enter password"
                  type="password"
                  passwordWithIcon
                />
              </View>
            </SubSection>

            <SubSection title="Text Area">
              <View className="gap-4">
                <TextArea
                  label="Default"
                  placeholder="Enter description..."
                  textareaSize="md"
                />
                <TextArea
                  label="Error state"
                  placeholder="Enter description..."
                  isError
                  errorMessage="Description is required"
                />
              </View>
            </SubSection>

            <SubSection title="Picker (Dropdown)">
              <View className="gap-4">
                <Picker
                  label="Select option"
                  placeholder="Choose one..."
                  selectedValue={pickerValue}
                  onValueChange={(val) => setPickerValue(val)}
                  items={[
                    { label: "Option One", value: "one" },
                    { label: "Option Two", value: "two" },
                    { label: "Option Three", value: "three" },
                    { label: "Option Four", value: "four" },
                  ]}
                />
                <Picker
                  label="Disabled"
                  placeholder="Cannot select"
                  disabled
                  items={[{ label: "N/A", value: "na" }]}
                />
              </View>
            </SubSection>

            <SubSection title="OTP Input">
              <View className="gap-4">
                <View>
                  <Typography
                    variant="caption"
                    fontWeight="medium"
                    className="text-gray-700 mb-3"
                  >
                    4 slots
                  </Typography>
                  <InputOTP slots={4} />
                </View>
                <View>
                  <Typography
                    variant="caption"
                    fontWeight="medium"
                    className="text-gray-700 mb-3"
                  >
                    6 slots
                  </Typography>
                  <InputOTP slots={6} />
                </View>
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ TAGS ════════════════ */}
          <Section
            title="Tags"
            description="Semantic status indicators with dot, shape, and size variants."
          >
            <SubSection title="Types">
              <View className="flex-row flex-wrap gap-2">
                <Tag title="Gray" type="gray" />
                <Tag title="Primary" type="primary" />
                <Tag title="Info" type="info" />
                <Tag title="Success" type="success" />
                <Tag title="Warning" type="warning" />
                <Tag title="Danger" type="danger" />
                <Tag title="Gray Light" type="grayLight" />
              </View>
            </SubSection>

            <SubSection title="Shapes">
              <View className="flex-row flex-wrap gap-2">
                <Tag title="Round + dot" type="success" shape="round" dot />
                <Tag
                  title="Round no dot"
                  type="info"
                  shape="round"
                  dot={false}
                />
                <Tag title="Square" type="primary" shape="square" />
                <Tag title="Square danger" type="danger" shape="square" />
              </View>
            </SubSection>

            <SubSection title="Sizes">
              <View className="flex-row flex-wrap gap-2 items-center">
                <Tag title="Small (sm)" type="primary" size="sm" />
                <Tag title="Large (lg)" type="primary" size="lg" />
                <Tag title="Danger sm" type="danger" size="sm" />
                <Tag title="Danger lg" type="danger" size="lg" />
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ AVATARS ════════════════ */}
          <Section
            title="Avatars"
            description="Circular and rectangular avatars across nine sizes."
          >
            <SubSection title="Rounded — all sizes">
              <View className="flex-row items-end flex-wrap gap-4">
                {(
                  [
                    "xs",
                    "sm",
                    "md",
                    "base",
                    "lg",
                    "xl",
                    "2xl",
                    "3xl",
                    "4xl",
                  ] as const
                ).map((size) => (
                  <View key={size} className="items-center gap-1">
                    <Avatar size={size} />
                    <Typography variant="footer" className="text-gray-400">
                      {size}
                    </Typography>
                  </View>
                ))}
              </View>
            </SubSection>

            <SubSection title="Rectangle — sizes">
              <View className="flex-row items-end flex-wrap gap-4">
                {(["md", "lg", "xl", "2xl", "3xl", "4xl"] as const).map(
                  (size) => (
                    <View key={size} className="items-center gap-1">
                      <Avatar size={size} type="rectangle" />
                      <Typography variant="footer" className="text-gray-400">
                        {size}
                      </Typography>
                    </View>
                  ),
                )}
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ SKELETON ════════════════ */}
          <Section
            title="Skeleton"
            description="Animated loading placeholders for content that is being fetched."
          >
            <SubSection title="Shapes">
              <View className="gap-4">
                <Skeleton height={20} width="100%" borderRadius={4} />
                <Skeleton height={20} width="70%" borderRadius={4} />
                <Skeleton height={20} width="45%" borderRadius={4} />
                <View className="flex-row gap-3 items-center">
                  <Skeleton width={48} height={48} borderRadius={24} />
                  <View className="flex-1 gap-2">
                    <Skeleton height={16} width="75%" borderRadius={4} />
                    <Skeleton height={12} width="50%" borderRadius={4} />
                  </View>
                </View>
                <Skeleton height={80} width="100%" borderRadius={8} />
                <View className="flex-row gap-3">
                  <Skeleton width={80} height={80} borderRadius={8} />
                  <Skeleton width={80} height={80} borderRadius={8} />
                  <Skeleton width={80} height={80} borderRadius={8} />
                </View>
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ CONTROLS ════════════════ */}
          <Section
            title="Controls"
            description="Interactive toggle switches and radio button selectors."
          >
            <SubSection title="Switch — sizes">
              <View className="gap-4">
                {[
                  {
                    size: "sm" as const,
                    label: "Small (sm)",
                    value: switchSm,
                    setter: setSwitchSm,
                  },
                  {
                    size: "md" as const,
                    label: "Medium (md)",
                    value: switchMd,
                    setter: setSwitchMd,
                  },
                  {
                    size: "lg" as const,
                    label: "Large (lg)",
                    value: switchLg,
                    setter: setSwitchLg,
                  },
                ].map(({ size, label, value, setter }) => (
                  <View
                    key={size}
                    className="flex-row items-center justify-between"
                  >
                    <View>
                      <Typography variant="body3" fontWeight="medium">
                        {label}
                      </Typography>
                      <Typography variant="caption" className="text-gray-400">
                        {value ? "On" : "Off"}
                      </Typography>
                    </View>
                    <AppSwitch
                      size={size}
                      value={value}
                      onValueChange={setter}
                    />
                  </View>
                ))}
                <View className="flex-row items-center justify-between opacity-50">
                  <Typography
                    variant="body3"
                    fontWeight="medium"
                    className="text-gray-500"
                  >
                    Disabled (on)
                  </Typography>
                  <AppSwitch size="md" value={true} disabled />
                </View>
                <View className="flex-row items-center justify-between opacity-50">
                  <Typography
                    variant="body3"
                    fontWeight="medium"
                    className="text-gray-500"
                  >
                    Disabled (off)
                  </Typography>
                  <AppSwitch size="md" value={false} disabled />
                </View>
              </View>
            </SubSection>

            <SubSection title="Radio Button">
              <View className="flex-row gap-6">
                <View className="flex-row items-center gap-2">
                  <RadioButton
                    value={radio1}
                    onValueChange={setRadio1}
                    inputSize="sm"
                  />
                  <Typography variant="body3">Checked</Typography>
                </View>
                <View className="flex-row items-center gap-2">
                  <RadioButton
                    value={radio2}
                    onValueChange={setRadio2}
                    inputSize="sm"
                  />
                  <Typography variant="body3">Unchecked</Typography>
                </View>
                <View className="flex-row items-center gap-2">
                  <RadioButton value={true} disabled inputSize="sm" />
                  <Typography variant="body3" className="text-gray-400">
                    Disabled
                  </Typography>
                </View>
              </View>
            </SubSection>

            <SubSection title="Radio Group">
              <View className="gap-3">
                <RadioGroup
                  value={radio1}
                  onValueChange={setRadio1}
                  label="Selected option"
                  inputSize="sm"
                />
                <RadioGroup
                  value={radio2}
                  onValueChange={setRadio2}
                  label="With sub-label"
                  subLabel="Additional helper text below the label"
                  inputSize="sm"
                />
                <RadioGroup
                  value={false}
                  label="Disabled option"
                  inputSize="sm"
                  disabled
                />
                <RadioGroup value={true} label="Large size" inputSize="lg" />
              </View>
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ NAVIGATION ════════════════ */}
          <Section
            title="Navigation"
            description="Tab bars and segmented controls for content switching."
          >
            <SubSection title="Tab Bar">
              <TabBar
                tabs={[
                  { label: "Overview", value: "overview" },
                  { label: "Details", value: "details" },
                  { label: "Activity", value: "activity" },
                ]}
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />
              <View className="bg-white border border-t-0 border-gray-100 rounded-b-lg p-4">
                <Typography variant="body3" className="text-medium">
                  Active tab:{" "}
                  <Typography variant="body3" fontWeight="semibold">
                    {activeTab}
                  </Typography>
                </Typography>
              </View>
            </SubSection>

            <SubSection title="Segmented Tabs">
              <SegmentedTabs
                activeTab={activeSegment}
                segments={[
                  {
                    name: "First",
                    value: "first",
                    onClickAction: () => setActiveSegment("first"),
                  },
                  {
                    name: "Second",
                    value: "second",
                    onClickAction: () => setActiveSegment("second"),
                  },
                  {
                    name: "Third",
                    value: "third",
                    onClickAction: () => setActiveSegment("third"),
                  },
                ]}
                showCount={[
                  { name: "first", count: 3 },
                  { name: "second", count: 12 },
                ]}
              />
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ DATA DISPLAY ════════════════ */}
          <Section
            title="Data Display"
            description="Cards, rows, and expandable sections for presenting structured information."
          >
            <SubSection title="Stat Cards">
              <View className="flex-row gap-3 flex-wrap">
                <StatCard
                  id={1}
                  title="Total Users"
                  count={1248}
                  icon={HomeIcon}
                  iconProps={{ color: ICON_COLORS.primary, size: 20 }}
                />
                <StatCard
                  id={2}
                  title="Active Sessions"
                  count="98.2%"
                  icon={UserIcon}
                  iconProps={{ color: ICON_COLORS.primary, size: 20 }}
                />
                <StatCard
                  id={3}
                  title="Pending"
                  count={42}
                  icon={HomeIcon}
                  iconProps={{ color: ICON_COLORS.gray, size: 20 }}
                />
              </View>
            </SubSection>

            <SubSection title="Info Rows">
              <View className="bg-white border border-gray-100 rounded-lg p-4 gap-3">
                <InfoRow label="Full Name" value="John Doe" />
                <View className="h-px bg-gray-100" />
                <InfoRow label="Email" value="john.doe@example.com" />
                <View className="h-px bg-gray-100" />
                <InfoRow label="Phone" value="+1 (555) 000-0000" />
                <View className="h-px bg-gray-100" />
                <InfoRow label="Role" value="Administrator" />
                <View className="h-px bg-gray-100" />
                <InfoRow label="Member Since" value="Jan 2024" />
              </View>
            </SubSection>

            <SubSection title="Accordion">
              <Accordion
                items={[
                  {
                    title: "What is Paramount RX?",
                    subTitle: "Platform overview",
                    content: (
                      <Typography
                        variant="body3"
                        className="text-medium leading-6"
                      >
                        Paramount RX is a comprehensive clinical operations
                        platform designed to streamline patient management and
                        care coordination workflows.
                      </Typography>
                    ),
                    isDefaultOpen: true,
                  },
                  {
                    title: "How do I get started?",
                    content: (
                      <Typography
                        variant="body3"
                        className="text-medium leading-6"
                      >
                        Sign in with your credentials, complete your profile
                        setup, and begin exploring the available features from
                        the home dashboard.
                      </Typography>
                    ),
                  },
                  {
                    title: "Need help or support?",
                    content: (
                      <Typography
                        variant="body3"
                        className="text-medium leading-6"
                      >
                        Reach our support team via the in-app chat or email
                        support@Paramountrx.com. Response time is typically
                        within one business day.
                      </Typography>
                    ),
                  },
                ]}
              />
            </SubSection>
          </Section>

          <Divider />

          {/* ════════════════ FEEDBACK ════════════════ */}
          <Section
            title="Feedback"
            description="Empty states and modal dialogs for user interaction and feedback."
          >
            <SubSection title="Empty State">
              <View className="bg-white border border-gray-100 rounded-lg overflow-hidden">
                <EmptyState
                  title="Nothing here yet"
                  description="Start by adding some records to see them listed here."
                  compact
                />
              </View>
            </SubSection>

            <SubSection title="Modal">
              <Button variant="outline" onPress={() => setModalVisible(true)}>
                Open Modal Demo
              </Button>

              <AppModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
              >
                <AppModal.Header
                  title="Design System Modal"
                  onClose={() => setModalVisible(false)}
                />
                <AppModal.Body>
                  <Typography variant="body3" className="text-medium leading-6">
                    This is the modal body. You can place forms, confirmation
                    messages, or detailed information inside. The modal supports
                    fade and slide animations.
                  </Typography>
                  <View className="mt-4 gap-2">
                    <InfoRow label="Animation" value="Fade" />
                    <View className="h-px bg-gray-100" />
                    <InfoRow label="Backdrop" value="50% black" />
                    <View className="h-px bg-gray-100" />
                    <InfoRow
                      label="Sub-components"
                      value="Header · Body · Footer"
                    />
                  </View>
                </AppModal.Body>
                <AppModal.Footer
                  onClose={() => setModalVisible(false)}
                  closeButtonText="Cancel"
                  showDefaultClose
                >
                  <Button size="sm" onPress={() => setModalVisible(false)}>
                    Confirm
                  </Button>
                </AppModal.Footer>
              </AppModal>
            </SubSection>
          </Section>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
