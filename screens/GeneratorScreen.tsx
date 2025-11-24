import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Modal,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography, Fonts } from "@/constants/theme";
import { useSavedPrompts } from "@/contexts/SavedPromptsContext";

type StyleKey =
  | "cyberpunk"
  | "biopunk"
  | "scifi"
  | "cinematic"
  | "fantasy"
  | "horror"
  | "wes_anderson"
  | "film_noir"
  | "imax"
  | "ghibli"
  | "vintage"
  | "claymation";

interface StyleConfig {
  name: string;
  materials: string[];
  optics: string[];
  lighting: string[];
  physics: string[];
}

const STYLE_CONFIG: Record<StyleKey, StyleConfig> = {
  cyberpunk: {
    name: "Cyberpunk Noir",
    materials: ["carbon fiber", "neon glass", "chrome", "holographic film"],
    optics: ["lens flare", "bokeh", "chromatic aberration", "bloom"],
    lighting: ["neon strips", "harsh shadows", "rim lighting", "volumetric fog"],
    physics: ["rain particles", "smoke simulation", "light scattering"],
  },
  biopunk: {
    name: "Biopunk",
    materials: ["organic tissue", "bioluminescent gel", "chitin", "membrane"],
    optics: ["soft focus", "diffusion", "shallow DOF"],
    lighting: ["bio-light", "subsurface scattering", "ambient occlusion"],
    physics: ["fluid dynamics", "growth patterns", "cellular structures"],
  },
  scifi: {
    name: "Clean Sci-Fi",
    materials: ["titanium", "glass", "LED panels", "carbon composite"],
    optics: ["crystal clear", "minimal aberration", "perfect focus"],
    lighting: ["clean white", "rim lighting", "HDRI"],
    physics: ["artificial gravity", "energy fields", "particle effects"],
  },
  cinematic: {
    name: "Cinematic Realism",
    materials: ["natural textures", "fabric", "wood", "metal"],
    optics: ["anamorphic", "vintage lens", "natural bokeh"],
    lighting: ["three-point", "golden hour", "practical lights"],
    physics: ["realistic motion blur", "depth", "atmospheric perspective"],
  },
  fantasy: {
    name: "Dark Fantasy",
    materials: ["stone", "iron", "weathered leather", "ancient wood"],
    optics: ["ethereal glow", "vignette", "soft edges"],
    lighting: ["candlelight", "moonlight", "fire glow", "mystical aura"],
    physics: ["particle magic", "fog", "god rays"],
  },
  horror: {
    name: "Analog Horror",
    materials: ["VHS tape", "film grain", "static noise"],
    optics: ["distortion", "tracking errors", "color bleeding"],
    lighting: ["harsh overhead", "deep shadows", "flickering"],
    physics: ["temporal artifacts", "scan lines", "degradation"],
  },
  wes_anderson: {
    name: "Wes Anderson",
    materials: ["pastel fabrics", "vintage paper", "retro props"],
    optics: ["symmetrical", "centered framing", "sharp focus"],
    lighting: ["flat lighting", "soft pastels", "even exposure"],
    physics: ["precise geometry", "perfect symmetry", "stop-motion feel"],
  },
  film_noir: {
    name: "Film Noir",
    materials: ["venetian blinds", "cigarette smoke", "wet pavement"],
    optics: ["high contrast", "deep blacks", "silver halide grain"],
    lighting: ["hard key light", "venetian shadows", "chiaroscuro"],
    physics: ["smoke wisps", "rain streaks", "dramatic silhouettes"],
  },
  imax: {
    name: "IMAX Epic",
    materials: ["ultra-high resolution textures", "large format detail"],
    optics: ["extreme sharpness", "minimal distortion", "wide field"],
    lighting: ["natural sunlight", "epic scale lighting", "atmospheric depth"],
    physics: ["vast scale", "environmental detail", "atmospheric scattering"],
  },
  ghibli: {
    name: "Studio Ghibli",
    materials: ["hand-painted textures", "watercolor", "cel animation"],
    optics: ["soft focus", "dreamy atmosphere", "gentle diffusion"],
    lighting: ["warm golden", "magical glow", "soft shadows"],
    physics: ["floating particles", "wind effects", "nature magic"],
  },
  vintage: {
    name: "Vintage 60s",
    materials: ["kodachrome", "film stock", "period props"],
    optics: ["warm color cast", "film grain", "slight vignette"],
    lighting: ["tungsten", "natural window light", "period accurate"],
    physics: ["period motion", "vintage color science", "analog feel"],
  },
  claymation: {
    name: "Claymation",
    materials: ["clay texture", "handmade props", "miniature sets"],
    optics: ["shallow DOF", "tilt-shift effect", "miniature scale"],
    lighting: ["practical lights", "studio setup", "controlled shadows"],
    physics: ["stop-motion", "tactile textures", "handcrafted feel"],
  },
};

const CAMERAS = [
  "ARRI Alexa LF",
  "RED Komodo 6K",
  "Sony Venice 2",
  "Canon C500 Mark II",
  "Blackmagic URSA 12K",
  "Panavision DXL2",
  "Phantom Flex4K",
  "ARRI Alexa Mini",
];

const SHOT_TYPES = [
  "Extreme Wide Shot",
  "Wide Shot",
  "Medium Shot",
  "Close-Up",
  "Extreme Close-Up",
  "Over-the-Shoulder",
  "Point of View",
  "Dutch Angle",
  "Bird's Eye View",
  "Worm's Eye View",
  "Two-Shot",
];

const MOVEMENTS = [
  "Static",
  "Dolly In",
  "Dolly Out",
  "Pan Left/Right",
  "Tilt Up/Down",
  "Steadicam Follow",
  "Crane Shot",
  "Gimbal",
  "Whip Pan",
];

const FOCAL_LENGTHS = [
  "14mm Ultra Wide",
  "24mm Wide",
  "35mm Standard",
  "50mm Portrait",
  "85mm Telephoto",
  "135mm Long",
  "200mm+ Extreme Tele",
];

const APERTURES = [
  "f/1.4 Bokeh",
  "f/2.8 Shallow",
  "f/4 Balanced",
  "f/8 Deep",
  "f/11+ Everything Sharp",
];

const COLOR_GRADES = [
  "Bleach Bypass",
  "Teal & Orange",
  "Nordic Noir",
  "Golden Warmth",
  "Cool Blue",
  "Vintage Fade",
  "High Contrast B&W",
  "Cinematic LUT",
];

const TIMES_OF_DAY = [
  "Golden Hour",
  "Blue Hour",
  "Harsh Noon",
  "Deep Night",
  "Dawn",
  "Dusk",
  "Overcast Day",
];

const WEATHER = [
  "Clear",
  "Heavy Rain",
  "Thick Fog",
  "Snow",
  "Dust Storm",
  "Lightning",
  "Hazy",
];

const FILM_STOCKS = [
  "Kodak Vision3 500T",
  "Fujifilm Eterna",
  "CineStill 800T",
  "Kodak 5219",
  "ORWO N74",
  "Agfa XT320",
];

const ASPECT_RATIOS = ["2.39:1", "16:9", "9:16"];

interface PromptTemplate {
  name: string;
  icon: string;
  concept: string;
  style: StyleKey;
  settings?: {
    camera?: string;
    shotType?: string;
    movement?: string;
    timeOfDay?: string;
    weather?: string;
  };
}

const TEMPLATES: PromptTemplate[] = [
  {
    name: "Sci-Fi Battle",
    icon: "zap",
    concept: "Epic space battle with laser fire, exploding starships, and debris floating in zero gravity",
    style: "scifi",
    settings: {
      shotType: "Wide Shot",
      movement: "Dolly In",
      timeOfDay: "Deep Night",
    },
  },
  {
    name: "Romantic Sunset",
    icon: "heart",
    concept: "Silhouette of couple on beach at sunset, warm golden light, gentle waves, peaceful atmosphere",
    style: "cinematic",
    settings: {
      shotType: "Wide Shot",
      movement: "Static",
      timeOfDay: "Golden Hour",
      weather: "Clear",
    },
  },
  {
    name: "Horror Scene",
    icon: "alert-triangle",
    concept: "Dark abandoned hospital corridor, flickering lights, shadows moving, eerie atmosphere",
    style: "horror",
    settings: {
      shotType: "Point of View",
      movement: "Steadicam Follow",
      timeOfDay: "Deep Night",
      weather: "Hazy",
    },
  },
  {
    name: "Epic Landscape",
    icon: "image",
    concept: "Majestic mountain range at dawn, misty valleys, dramatic clouds, vast scale",
    style: "imax",
    settings: {
      shotType: "Extreme Wide Shot",
      movement: "Crane Shot",
      timeOfDay: "Dawn",
      weather: "Clear",
    },
  },
  {
    name: "Character Portrait",
    icon: "user",
    concept: "Close-up of weathered face, intense eyes, dramatic lighting, rich detail",
    style: "cinematic",
    settings: {
      shotType: "Close-Up",
      movement: "Static",
      timeOfDay: "Overcast Day",
    },
  },
  {
    name: "Urban Exploration",
    icon: "map-pin",
    concept: "Neon-lit cyberpunk street at night, rain-slicked pavement, holographic advertisements, crowds",
    style: "cyberpunk",
    settings: {
      shotType: "Medium Shot",
      movement: "Dolly Out",
      timeOfDay: "Deep Night",
      weather: "Heavy Rain",
    },
  },
  {
    name: "Fantasy Castle",
    icon: "home",
    concept: "Ancient castle on misty mountain peak, moonlight breaking through clouds, mystical atmosphere",
    style: "fantasy",
    settings: {
      shotType: "Wide Shot",
      movement: "Crane Shot",
      timeOfDay: "Dusk",
      weather: "Thick Fog",
    },
  },
  {
    name: "Underwater Scene",
    icon: "droplet",
    concept: "Underwater coral reef teeming with colorful fish, sun rays piercing through water, serene beauty",
    style: "ghibli",
    settings: {
      shotType: "Wide Shot",
      movement: "Pan Left/Right",
      timeOfDay: "Harsh Noon",
      weather: "Clear",
    },
  },
  {
    name: "Space Station",
    icon: "globe",
    concept: "Futuristic space station interior, clean white corridors, advanced technology, zero gravity effects",
    style: "scifi",
    settings: {
      shotType: "Medium Shot",
      movement: "Dolly In",
      camera: "ARRI Alexa LF",
    },
  },
  {
    name: "Noir Detective",
    icon: "briefcase",
    concept: "Detective in fedora and trench coat, standing under streetlight in rain, cigarette smoke swirling",
    style: "film_noir",
    settings: {
      shotType: "Medium Shot",
      movement: "Static",
      timeOfDay: "Deep Night",
      weather: "Heavy Rain",
    },
  },
];

interface GeneratedPrompt {
  timestamp: number;
  masterPrompt: string;
  variantA: string;
  variantB: string;
  variantC: string;
  variantD: string;
}

export default function GeneratorScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { savedPrompts, savePrompt, deletePrompt, updatePromptName, toggleFavorite } =
    useSavedPrompts();

  const [concept, setConcept] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<StyleKey>("cyberpunk");
  const [aspectRatio, setAspectRatio] = useState("2.39:1");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [camera, setCamera] = useState<string | null>(null);
  const [shotType, setShotType] = useState<string | null>(null);
  const [movement, setMovement] = useState<string | null>(null);
  const [focalLength, setFocalLength] = useState<string | null>(null);
  const [aperture, setAperture] = useState<string | null>(null);
  const [colorGrade, setColorGrade] = useState<string | null>(null);
  const [timeOfDay, setTimeOfDay] = useState<string | null>(null);
  const [weather, setWeather] = useState<string | null>(null);
  const [filmStock, setFilmStock] = useState<string | null>(null);

  const [enhancers, setEnhancers] = useState({
    grain: false,
    vignette: false,
    bloom: false,
    aberration: false,
  });

  const [promptWeights, setPromptWeights] = useState({
    lighting: 1.0,
    color: 1.0,
    composition: 1.0,
    atmosphere: 1.0,
    detail: 1.0,
  });

  const [generatedPrompts, setGeneratedPrompts] = useState<GeneratedPrompt[]>(
    []
  );
  const [showSaved, setShowSaved] = useState(false);
  const [saveModalVisible, setSaveModalVisible] = useState(false);
  const [promptToSave, setPromptToSave] = useState<GeneratedPrompt | null>(
    null
  );
  const [promptName, setPromptName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFavorites, setFilterFavorites] = useState(false);

  const random = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  const filteredPrompts = savedPrompts.filter((prompt) => {
    const matchesSearch = (prompt.name || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorites = !filterFavorites || (prompt.isFavorite ?? false);
    return matchesSearch && matchesFavorites;
  });

  const applyWeight = (text: string, weight: number): string => {
    if (weight === 1.0) return text;
    const strength = weight > 1 ? "strong" : "subtle";
    const emphasis = weight > 1.5 ? "emphasized " : weight < 0.7 ? "soft " : "";
    return `${emphasis}${text}`;
  };

  const generatePrompts = () => {
    if (!concept.trim()) {
      Alert.alert("Error", "Please enter a core visual concept");
      return;
    }

    const style = STYLE_CONFIG[selectedStyle];
    const material = random(style.materials);
    const optic = random(style.optics);
    const lighting = applyWeight(random(style.lighting), promptWeights.lighting);
    const physics = random(style.physics);

    const enhancerList = Object.entries(enhancers)
      .filter(([_, enabled]) => enabled)
      .map(([name]) => name);

    const colorEmphasis = promptWeights.color !== 1.0 
      ? `, ${applyWeight("rich color palette", promptWeights.color)}`
      : "";
    
    const compositionEmphasis = promptWeights.composition !== 1.0
      ? `, ${applyWeight("dynamic composition", promptWeights.composition)}`
      : "";
    
    const atmosphereEmphasis = promptWeights.atmosphere !== 1.0
      ? `, ${applyWeight("atmospheric mood", promptWeights.atmosphere)}`
      : "";
    
    const detailEmphasis = promptWeights.detail !== 1.0
      ? `, ${applyWeight("intricate details", promptWeights.detail)}`
      : "";

    const weightedElements = `${colorEmphasis}${compositionEmphasis}${atmosphereEmphasis}${detailEmphasis}`;

    const basePrompt = `${concept}, ${style.name} aesthetic, ${material}, ${optic}, ${lighting}, ${physics}${
      enhancerList.length ? ", " + enhancerList.join(", ") : ""
    }${weightedElements}, aspect ratio ${aspectRatio}`;

    const masterPrompt = `${basePrompt}, masterpiece, award-winning cinematography, professional color grading`;

    const variantA = `${basePrompt}, glitch POV aesthetic, digital artifacts, distorted perspective`;

    const variantB = `${basePrompt}, ultra-wide cinematic shot, epic scale, dramatic composition`;

    const advancedDetails = [
      camera,
      shotType,
      movement,
      focalLength,
      aperture,
      colorGrade,
      timeOfDay,
      weather,
      filmStock,
    ]
      .filter(Boolean)
      .join(", ");

    const variantC = advancedDetails
      ? `${basePrompt}, ${advancedDetails}, professional cinematography`
      : `${basePrompt}, director's cut, film festival quality`;

    const variantD = `${concept}, macro photography, extreme detail, ${optic}, ${lighting}, shallow depth of field, f/1.4`;

    const generated: GeneratedPrompt = {
      timestamp: Date.now(),
      masterPrompt,
      variantA,
      variantB,
      variantC,
      variantD,
    };

    setGeneratedPrompts([generated, ...generatedPrompts]);
  };

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert("Copied", "Prompt copied to clipboard");
  };

  const handleSavePrompt = (prompt: GeneratedPrompt) => {
    setPromptToSave(prompt);
    setPromptName("");
    setSaveModalVisible(true);
  };

  const confirmSave = async () => {
    if (!promptToSave || !promptName.trim()) {
      Alert.alert("Error", "Please enter a name for this prompt");
      return;
    }

    await savePrompt({
      name: promptName.trim(),
      masterPrompt: promptToSave.masterPrompt,
      variantA: promptToSave.variantA,
      variantB: promptToSave.variantB,
      variantC: promptToSave.variantC,
      variantD: promptToSave.variantD,
    });

    setSaveModalVisible(false);
    setPromptToSave(null);
    setPromptName("");
    Alert.alert("Saved", "Prompt saved successfully");
  };

  const handleDeleteSaved = (id: string) => {
    Alert.alert("Delete Prompt", "Are you sure you want to delete this prompt?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deletePrompt(id),
      },
    ]);
  };

  const handleEditName = (id: string, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const confirmEditName = async (id: string) => {
    if (editName.trim()) {
      await updatePromptName(id, editName.trim());
      setEditingId(null);
      setEditName("");
    }
  };

  const exportAllPrompts = async () => {
    if (savedPrompts.length === 0) {
      Alert.alert("No Prompts", "No saved prompts to export");
      return;
    }

    let exportText = "=== CINEPROMPT PRO - EXPORTED PROMPTS ===\n\n";
    
    savedPrompts.forEach((prompt, index) => {
      exportText += `[${index + 1}] ${prompt.name}\n`;
      exportText += `Date: ${new Date(prompt.timestamp).toLocaleString()}\n`;
      exportText += `${prompt.isFavorite ? "⭐ FAVORITE\n" : ""}`;
      exportText += `\nMASTER PROMPT:\n${prompt.masterPrompt}\n`;
      exportText += `\nVARIANT A - GLITCH POV:\n${prompt.variantA}\n`;
      exportText += `\nVARIANT B - WIDE CINEMATIC:\n${prompt.variantB}\n`;
      exportText += `\nVARIANT C - PRO CINE:\n${prompt.variantC}\n`;
      exportText += `\nVARIANT D - MACRO:\n${prompt.variantD}\n`;
      exportText += `\n${"=".repeat(60)}\n\n`;
    });

    exportText += `Total Prompts: ${savedPrompts.length}\n`;
    exportText += `Exported on: ${new Date().toLocaleString()}\n`;

    await Clipboard.setStringAsync(exportText);
    Alert.alert(
      "Exported Successfully",
      `All ${savedPrompts.length} prompts have been copied to clipboard in formatted text`
    );
  };

  const applyTemplate = (template: PromptTemplate) => {
    setConcept(template.concept);
    setSelectedStyle(template.style);
    
    if (template.settings) {
      setCamera(template.settings.camera || null);
      setShotType(template.settings.shotType || null);
      setMovement(template.settings.movement || null);
      setTimeOfDay(template.settings.timeOfDay || null);
      setWeather(template.settings.weather || null);
    }
    
    Alert.alert("Template Applied", `"${template.name}" template loaded successfully`);
  };

  const renderSelector = <T,>(
    items: T[],
    selected: T | null,
    onSelect: (item: T) => void,
    displayName?: (item: T) => string
  ) => {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {items.map((item, index) => {
          const isSelected = selected === item;
          const display = displayName ? displayName(item) : String(item);
          return (
            <Pressable
              key={index}
              onPress={() => onSelect(isSelected ? null : (item as T))}
              style={[
                styles.pill,
                {
                  backgroundColor: isSelected
                    ? colors.accent
                    : colors.backgroundDefault,
                  borderColor: isSelected ? colors.accent : colors.border,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.pillText,
                  { color: isSelected ? "#ffffff" : colors.textSecondary },
                ]}
              >
                {display}
              </ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <>
      <ScreenScrollView
        style={[styles.container, { backgroundColor: colors.backgroundRoot }]}
      >
        <View style={styles.header}>
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: colors.accent }]} />
            <ThemedText
              style={[styles.statusText, { color: colors.textSecondary }]}
            >
              READY
            </ThemedText>
          </View>
          <Pressable
            onPress={() => setShowSaved(true)}
            style={styles.bookmarkButton}
          >
            <Feather name="bookmark" size={20} color={colors.accent} />
            {savedPrompts.length > 0 && (
              <View
                style={[styles.badge, { backgroundColor: colors.accent }]}
              >
                <ThemedText style={styles.badgeText}>
                  {savedPrompts.length}
                </ThemedText>
              </View>
            )}
          </Pressable>
        </View>

        <View style={[styles.panel, { backgroundColor: colors.backgroundDefault, borderColor: colors.border }]}>
          <ThemedText style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            QUICK START TEMPLATES
          </ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.templatesScroll}>
            {TEMPLATES.map((template, index) => (
              <Pressable
                key={index}
                onPress={() => applyTemplate(template)}
                style={[
                  styles.templateCard,
                  {
                    backgroundColor: colors.backgroundRoot,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View style={[styles.templateIcon, { backgroundColor: colors.accent }]}>
                  <Feather name={template.icon as any} size={18} color="#ffffff" />
                </View>
                <ThemedText style={[styles.templateName, { color: colors.text }]}>
                  {template.name}
                </ThemedText>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.panel, { backgroundColor: colors.backgroundDefault, borderColor: colors.border }]}>
          <ThemedText style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            CORE VISUAL CONCEPT
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.backgroundRoot,
                borderColor: colors.border,
                color: colors.text,
                fontFamily: Fonts.mono,
              },
            ]}
            placeholder="A neon-lit cyberpunk street at night..."
            placeholderTextColor={colors.textDim}
            value={concept}
            onChangeText={setConcept}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={[styles.panel, { backgroundColor: colors.backgroundDefault, borderColor: colors.border }]}>
          <ThemedText style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            CINEMATIC STYLE
          </ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(Object.keys(STYLE_CONFIG) as StyleKey[]).map((key) => {
              const isSelected = selectedStyle === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => setSelectedStyle(key)}
                  style={[
                    styles.stylePill,
                    {
                      backgroundColor: isSelected
                        ? colors.accent
                        : colors.backgroundRoot,
                      borderColor: isSelected ? colors.accent : colors.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.stylePillText,
                      { color: isSelected ? "#ffffff" : colors.textSecondary },
                    ]}
                  >
                    {STYLE_CONFIG[key].name}
                  </ThemedText>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <Pressable
          onPress={() => setShowAdvanced(!showAdvanced)}
          style={[
            styles.advancedHeader,
            {
              backgroundColor: colors.backgroundDefault,
              borderColor: colors.border,
            },
          ]}
        >
          <ThemedText
            style={[styles.sectionLabel, { color: colors.accent }]}
          >
            ADVANCED CINEMATOGRAPHY
          </ThemedText>
          <Feather
            name={showAdvanced ? "chevron-up" : "chevron-down"}
            size={20}
            color={colors.accent}
          />
        </Pressable>

        {showAdvanced && (
          <View
            style={[
              styles.panel,
              {
                backgroundColor: colors.backgroundDefault,
                borderColor: colors.border,
              },
            ]}
          >
            <ThemedText
              style={[styles.advancedLabel, { color: colors.textSecondary }]}
            >
              CAMERA
            </ThemedText>
            {renderSelector(CAMERAS, camera, setCamera)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              SHOT TYPE
            </ThemedText>
            {renderSelector(SHOT_TYPES, shotType, setShotType)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              MOVEMENT
            </ThemedText>
            {renderSelector(MOVEMENTS, movement, setMovement)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              FOCAL LENGTH
            </ThemedText>
            {renderSelector(FOCAL_LENGTHS, focalLength, setFocalLength)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              APERTURE
            </ThemedText>
            {renderSelector(APERTURES, aperture, setAperture)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              COLOR GRADE
            </ThemedText>
            {renderSelector(COLOR_GRADES, colorGrade, setColorGrade)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              TIME OF DAY
            </ThemedText>
            {renderSelector(TIMES_OF_DAY, timeOfDay, setTimeOfDay)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              WEATHER
            </ThemedText>
            {renderSelector(WEATHER, weather, setWeather)}

            <ThemedText
              style={[
                styles.advancedLabel,
                { color: colors.textSecondary, marginTop: Spacing.lg },
              ]}
            >
              FILM STOCK
            </ThemedText>
            {renderSelector(FILM_STOCKS, filmStock, setFilmStock)}
          </View>
        )}

        <View
          style={[
            styles.panel,
            {
              backgroundColor: colors.backgroundDefault,
              borderColor: colors.border,
            },
          ]}
        >
          <ThemedText
            style={[styles.sectionLabel, { color: colors.textSecondary }]}
          >
            TECHNICAL ENHANCERS
          </ThemedText>
          <View style={styles.enhancersGrid}>
            {Object.keys(enhancers).map((key) => (
              <Pressable
                key={key}
                onPress={() =>
                  setEnhancers({
                    ...enhancers,
                    [key]: !enhancers[key as keyof typeof enhancers],
                  })
                }
                style={styles.checkboxRow}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: enhancers[
                        key as keyof typeof enhancers
                      ]
                        ? colors.accent
                        : colors.backgroundRoot,
                      borderColor: colors.accent,
                    },
                  ]}
                >
                  {enhancers[key as keyof typeof enhancers] && (
                    <Feather name="check" size={14} color="#ffffff" />
                  )}
                </View>
                <ThemedText
                  style={[styles.checkboxLabel, { color: colors.text }]}
                >
                  {key.toUpperCase()}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>

        <View
          style={[
            styles.panel,
            {
              backgroundColor: colors.backgroundDefault,
              borderColor: colors.border,
            },
          ]}
        >
          <ThemedText
            style={[styles.sectionLabel, { color: colors.textSecondary }]}
          >
            PROMPT WEIGHTS
          </ThemedText>
          <ThemedText style={[styles.weightDescription, { color: colors.textDim }]}>
            Adjust emphasis of different elements (0.5 = subtle, 2.0 = strong)
          </ThemedText>
          
          {Object.keys(promptWeights).map((key) => {
            const weightKey = key as keyof typeof promptWeights;
            const levels = [0.5, 0.75, 1.0, 1.5, 2.0];
            return (
              <View key={key} style={styles.weightRow}>
                <ThemedText style={[styles.weightLabel, { color: colors.textSecondary }]}>
                  {key.toUpperCase()}
                </ThemedText>
                <View style={styles.weightControls}>
                  {levels.map((level) => (
                    <Pressable
                      key={level}
                      onPress={() =>
                        setPromptWeights({ ...promptWeights, [weightKey]: level })
                      }
                      style={[
                        styles.weightButton,
                        {
                          backgroundColor:
                            promptWeights[weightKey] === level
                              ? colors.accent
                              : colors.backgroundRoot,
                          borderColor:
                            promptWeights[weightKey] === level
                              ? colors.accent
                              : colors.border,
                        },
                      ]}
                    >
                      <ThemedText
                        style={[
                          styles.weightButtonText,
                          {
                            color:
                              promptWeights[weightKey] === level
                                ? "#ffffff"
                                : colors.textDim,
                          },
                        ]}
                      >
                        {level}
                      </ThemedText>
                    </Pressable>
                  ))}
                </View>
              </View>
            );
          })}
        </View>

        <View
          style={[
            styles.panel,
            {
              backgroundColor: colors.backgroundDefault,
              borderColor: colors.border,
            },
          ]}
        >
          <ThemedText
            style={[styles.sectionLabel, { color: colors.textSecondary }]}
          >
            ASPECT RATIO
          </ThemedText>
          <View style={styles.aspectRatioRow}>
            {ASPECT_RATIOS.map((ratio) => (
              <Pressable
                key={ratio}
                onPress={() => setAspectRatio(ratio)}
                style={[
                  styles.aspectButton,
                  {
                    backgroundColor:
                      aspectRatio === ratio
                        ? colors.accent
                        : colors.backgroundRoot,
                    borderColor:
                      aspectRatio === ratio ? colors.accent : colors.border,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.aspectText,
                    {
                      color:
                        aspectRatio === ratio ? "#ffffff" : colors.textSecondary,
                    },
                  ]}
                >
                  {ratio}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          onPress={generatePrompts}
          style={[styles.generateButton, { backgroundColor: colors.accent }]}
        >
          <ThemedText style={styles.generateText}>GENERATE PROMPTS</ThemedText>
        </Pressable>

        {generatedPrompts.length > 0 && (
          <>
            <View style={styles.outputHeader}>
              <ThemedText
                style={[styles.sectionLabel, { color: colors.accent }]}
              >
                OUTPUT
              </ThemedText>
              <Pressable onPress={() => setGeneratedPrompts([])}>
                <ThemedText
                  style={[styles.clearText, { color: colors.textSecondary }]}
                >
                  CLEAR LOG
                </ThemedText>
              </Pressable>
            </View>

            {generatedPrompts.map((prompt, index) => (
              <View key={index} style={styles.generatedSection}>
                <ThemedText
                  style={[styles.timestamp, { color: colors.textDim }]}
                >
                  {new Date(prompt.timestamp).toLocaleString()}
                </ThemedText>

                <View
                  style={[
                    styles.promptCard,
                    {
                      backgroundColor: colors.backgroundDefault,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <View style={styles.promptHeader}>
                    <ThemedText
                      style={[styles.variantName, { color: colors.accent }]}
                    >
                      MASTER PROMPT
                    </ThemedText>
                    <Pressable onPress={() => handleSavePrompt(prompt)}>
                      <ThemedText
                        style={[styles.saveButton, { color: colors.accent }]}
                      >
                        SAVE
                      </ThemedText>
                    </Pressable>
                  </View>
                  <ThemedText
                    style={[
                      styles.promptText,
                      { color: colors.text, fontFamily: Fonts.mono },
                    ]}
                  >
                    {prompt.masterPrompt}
                  </ThemedText>
                  <Pressable
                    onPress={() => copyToClipboard(prompt.masterPrompt)}
                    style={styles.copyButton}
                  >
                    <Feather name="copy" size={16} color={colors.accent} />
                    <ThemedText
                      style={[styles.copyText, { color: colors.accent }]}
                    >
                      COPY
                    </ThemedText>
                  </Pressable>
                </View>

                <View
                  style={[
                    styles.promptCard,
                    {
                      backgroundColor: colors.backgroundDefault,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[styles.variantName, { color: colors.accent }]}
                  >
                    VARIANT A - GLITCH POV
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.promptText,
                      { color: colors.text, fontFamily: Fonts.mono },
                    ]}
                  >
                    {prompt.variantA}
                  </ThemedText>
                  <Pressable
                    onPress={() => copyToClipboard(prompt.variantA)}
                    style={styles.copyButton}
                  >
                    <Feather name="copy" size={16} color={colors.accent} />
                    <ThemedText
                      style={[styles.copyText, { color: colors.accent }]}
                    >
                      COPY
                    </ThemedText>
                  </Pressable>
                </View>

                <View
                  style={[
                    styles.promptCard,
                    {
                      backgroundColor: colors.backgroundDefault,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[styles.variantName, { color: colors.accent }]}
                  >
                    VARIANT B - WIDE CINEMATIC
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.promptText,
                      { color: colors.text, fontFamily: Fonts.mono },
                    ]}
                  >
                    {prompt.variantB}
                  </ThemedText>
                  <Pressable
                    onPress={() => copyToClipboard(prompt.variantB)}
                    style={styles.copyButton}
                  >
                    <Feather name="copy" size={16} color={colors.accent} />
                    <ThemedText
                      style={[styles.copyText, { color: colors.accent }]}
                    >
                      COPY
                    </ThemedText>
                  </Pressable>
                </View>

                <View
                  style={[
                    styles.promptCard,
                    {
                      backgroundColor: colors.backgroundDefault,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[styles.variantName, { color: colors.accent }]}
                  >
                    VARIANT C - PRO CINE
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.promptText,
                      { color: colors.text, fontFamily: Fonts.mono },
                    ]}
                  >
                    {prompt.variantC}
                  </ThemedText>
                  <Pressable
                    onPress={() => copyToClipboard(prompt.variantC)}
                    style={styles.copyButton}
                  >
                    <Feather name="copy" size={16} color={colors.accent} />
                    <ThemedText
                      style={[styles.copyText, { color: colors.accent }]}
                    >
                      COPY
                    </ThemedText>
                  </Pressable>
                </View>

                <View
                  style={[
                    styles.promptCard,
                    {
                      backgroundColor: colors.backgroundDefault,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[styles.variantName, { color: colors.accent }]}
                  >
                    VARIANT D - MACRO
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.promptText,
                      { color: colors.text, fontFamily: Fonts.mono },
                    ]}
                  >
                    {prompt.variantD}
                  </ThemedText>
                  <Pressable
                    onPress={() => copyToClipboard(prompt.variantD)}
                    style={styles.copyButton}
                  >
                    <Feather name="copy" size={16} color={colors.accent} />
                    <ThemedText
                      style={[styles.copyText, { color: colors.accent }]}
                    >
                      COPY
                    </ThemedText>
                  </Pressable>
                </View>
              </View>
            ))}
          </>
        )}
      </ScreenScrollView>

      <Modal
        visible={showSaved}
        animationType="slide"
        transparent
        onRequestClose={() => setShowSaved(false)}
      >
        <View
          style={[
            styles.modalOverlay,
            { backgroundColor: "rgba(0, 0, 0, 0.9)" },
          ]}
        >
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: colors.backgroundDefault,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <ThemedText
                style={[styles.modalTitle, { color: colors.accent }]}
              >
                SAVED PROMPTS
              </ThemedText>
              <View style={styles.modalHeaderActions}>
                <Pressable
                  onPress={exportAllPrompts}
                  style={[
                    styles.exportButton,
                    {
                      backgroundColor: colors.backgroundRoot,
                      borderColor: colors.accent,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Export all prompts"
                  testID="export-all-button"
                >
                  <Feather name="download" size={16} color={colors.accent} />
                  <ThemedText
                    style={[styles.exportButtonText, { color: colors.accent }]}
                  >
                    EXPORT
                  </ThemedText>
                </Pressable>
                <Pressable onPress={() => setShowSaved(false)}>
                  <Feather name="x" size={24} color={colors.text} />
                </Pressable>
              </View>
            </View>

            <TextInput
              style={[
                styles.searchInput,
                {
                  backgroundColor: colors.backgroundRoot,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Search prompts..."
              placeholderTextColor={colors.textDim}
              value={searchQuery}
              onChangeText={setSearchQuery}
              testID="search-input"
            />

            <Pressable
              onPress={() => setFilterFavorites(!filterFavorites)}
              style={[
                styles.filterButton,
                {
                  backgroundColor: filterFavorites
                    ? colors.accent
                    : colors.backgroundRoot,
                  borderColor: filterFavorites ? colors.accent : colors.border,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={filterFavorites ? "Show all prompts" : "Show favorites only"}
              accessibilityState={{ selected: filterFavorites }}
              testID="favorites-filter-toggle"
            >
              <Feather
                name="star"
                size={16}
                color={filterFavorites ? "#ffffff" : colors.textSecondary}
              />
              <ThemedText
                style={[
                  styles.filterButtonText,
                  {
                    color: filterFavorites ? "#ffffff" : colors.textSecondary,
                  },
                ]}
              >
                {filterFavorites ? "SHOW ALL" : "FAVORITES ONLY"}
              </ThemedText>
            </Pressable>

            <ScrollView style={styles.savedList}>
              {filteredPrompts.length === 0 ? (
                <View style={styles.emptyState}>
                  <Feather
                    name={searchQuery || filterFavorites ? "search" : "bookmark"}
                    size={48}
                    color={colors.textDim}
                  />
                  <ThemedText
                    style={[styles.emptyText, { color: colors.textSecondary }]}
                  >
                    {searchQuery || filterFavorites ? "No prompts found" : "No saved prompts yet"}
                  </ThemedText>
                </View>
              ) : (
                filteredPrompts.map((saved) => (
                  <View
                    key={saved.id}
                    style={[
                      styles.savedItem,
                      {
                        backgroundColor: colors.backgroundRoot,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    {editingId === saved.id ? (
                      <View style={styles.editRow}>
                        <TextInput
                          style={[
                            styles.editInput,
                            {
                              backgroundColor: colors.backgroundDefault,
                              borderColor: colors.accent,
                              color: colors.text,
                            },
                          ]}
                          value={editName}
                          onChangeText={setEditName}
                          autoFocus
                        />
                        <Pressable
                          onPress={() => confirmEditName(saved.id)}
                          style={[
                            styles.editConfirm,
                            { backgroundColor: colors.accent },
                          ]}
                        >
                          <Feather name="check" size={16} color="#ffffff" />
                        </Pressable>
                      </View>
                    ) : (
                      <>
                        <View style={styles.savedHeader}>
                          <View style={{ flex: 1 }}>
                            <ThemedText
                              style={[
                                styles.savedName,
                                { color: colors.text },
                              ]}
                            >
                              {saved.name}
                            </ThemedText>
                            <ThemedText
                              style={[
                                styles.savedDate,
                                { color: colors.textDim },
                              ]}
                            >
                              {new Date(saved.timestamp).toLocaleDateString()}
                            </ThemedText>
                          </View>
                          <View style={styles.savedActions}>
                            <Pressable
                              onPress={() => toggleFavorite(saved.id)}
                              style={styles.iconButton}
                              accessibilityRole="button"
                              accessibilityLabel={saved.isFavorite ? "Unfavorite" : "Favorite"}
                              accessibilityState={{ checked: saved.isFavorite }}
                              aria-checked={saved.isFavorite}
                              aria-pressed={saved.isFavorite}
                              testID={`favorite-toggle-${saved.id}`}
                            >
                              <Feather
                                name={saved.isFavorite ? "star" : "star"}
                                size={18}
                                color={saved.isFavorite ? colors.accent : colors.textDim}
                                fill={saved.isFavorite ? colors.accent : "none"}
                              />
                            </Pressable>
                            <Pressable
                              onPress={() =>
                                handleEditName(saved.id, saved.name)
                              }
                              style={styles.iconButton}
                            >
                              <Feather
                                name="edit-2"
                                size={18}
                                color={colors.accent}
                              />
                            </Pressable>
                            <Pressable
                              onPress={() => handleDeleteSaved(saved.id)}
                              style={styles.iconButton}
                            >
                              <Feather
                                name="trash-2"
                                size={18}
                                color={colors.accent}
                              />
                            </Pressable>
                          </View>
                        </View>
                        <ThemedText
                          style={[
                            styles.savedPreview,
                            {
                              color: colors.textSecondary,
                              fontFamily: Fonts.mono,
                            },
                          ]}
                          numberOfLines={2}
                        >
                          {saved.masterPrompt}
                        </ThemedText>
                        <View style={styles.savedButtons}>
                          <Pressable
                            onPress={() =>
                              copyToClipboard(saved.masterPrompt)
                            }
                            style={[
                              styles.smallButton,
                              {
                                backgroundColor: colors.backgroundDefault,
                                borderColor: colors.accent,
                              },
                            ]}
                          >
                            <ThemedText
                              style={[
                                styles.smallButtonText,
                                { color: colors.accent },
                              ]}
                            >
                              COPY MASTER
                            </ThemedText>
                          </Pressable>
                          <Pressable
                            onPress={() =>
                              copyToClipboard(
                                `${saved.masterPrompt}\n\n${saved.variantA}\n\n${saved.variantB}\n\n${saved.variantC}\n\n${saved.variantD}`
                              )
                            }
                            style={[
                              styles.smallButton,
                              {
                                backgroundColor: colors.accent,
                                borderColor: colors.accent,
                              },
                            ]}
                          >
                            <ThemedText
                              style={[
                                styles.smallButtonText,
                                { color: "#ffffff" },
                              ]}
                            >
                              COPY ALL
                            </ThemedText>
                          </Pressable>
                        </View>
                      </>
                    )}
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={saveModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setSaveModalVisible(false)}
      >
        <View
          style={[
            styles.modalOverlay,
            { backgroundColor: "rgba(0, 0, 0, 0.8)" },
          ]}
        >
          <View
            style={[
              styles.saveModal,
              {
                backgroundColor: colors.backgroundDefault,
                borderColor: colors.border,
              },
            ]}
          >
            <ThemedText
              style={[styles.saveModalTitle, { color: colors.accent }]}
            >
              SAVE PROMPT
            </ThemedText>
            <TextInput
              style={[
                styles.saveInput,
                {
                  backgroundColor: colors.backgroundRoot,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Enter prompt name..."
              placeholderTextColor={colors.textDim}
              value={promptName}
              onChangeText={setPromptName}
              autoFocus
            />
            <View style={styles.saveModalButtons}>
              <Pressable
                onPress={() => setSaveModalVisible(false)}
                style={[
                  styles.saveModalButton,
                  {
                    backgroundColor: colors.backgroundRoot,
                    borderColor: colors.border,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.saveModalButtonText,
                    { color: colors.textSecondary },
                  ]}
                >
                  CANCEL
                </ThemedText>
              </Pressable>
              <Pressable
                onPress={confirmSave}
                style={[
                  styles.saveModalButton,
                  { backgroundColor: colors.accent, borderColor: colors.accent },
                ]}
              >
                <ThemedText
                  style={[
                    styles.saveModalButtonText,
                    { color: "#ffffff" },
                  ]}
                >
                  SAVE
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
  },
  bookmarkButton: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#ffffff",
  },
  panel: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 2,
    marginBottom: Spacing.md,
  },
  templatesScroll: {
    marginHorizontal: -Spacing.xl,
    paddingHorizontal: Spacing.xl,
  },
  templateCard: {
    width: 120,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginRight: Spacing.md,
    alignItems: "center",
  },
  templateIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  templateName: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  input: {
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    padding: Spacing.lg,
    fontSize: 14,
    minHeight: 100,
    textAlignVertical: "top",
  },
  stylePill: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  stylePillText: {
    fontSize: 13,
    fontWeight: "600",
  },
  advancedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  advancedLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.5,
    marginBottom: Spacing.sm,
  },
  pill: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
  },
  enhancersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "45%",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },
  checkboxLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  weightDescription: {
    fontSize: 11,
    marginBottom: Spacing.lg,
    fontStyle: "italic",
  },
  weightRow: {
    marginBottom: Spacing.lg,
  },
  weightLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  weightControls: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  weightButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    alignItems: "center",
  },
  weightButtonText: {
    fontSize: 11,
    fontWeight: "600",
  },
  aspectRatioRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  aspectButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "center",
  },
  aspectText: {
    fontSize: 14,
    fontWeight: "600",
  },
  generateButton: {
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  generateText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: 1,
  },
  outputHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  clearText: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
  },
  generatedSection: {
    marginBottom: Spacing["2xl"],
  },
  timestamp: {
    fontSize: 11,
    marginBottom: Spacing.sm,
  },
  promptCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  promptHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  variantName: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  saveButton: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  promptText: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  copyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    alignSelf: "flex-end",
  },
  copyText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    width: "100%",
    maxHeight: "85%",
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing.xl,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 2,
  },
  modalHeaderActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  exportButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  exportButtonText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  searchInput: {
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    padding: Spacing.md,
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  savedList: {
    flex: 1,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: Spacing["4xl"],
  },
  emptyText: {
    fontSize: 14,
    marginTop: Spacing.lg,
  },
  savedItem: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  savedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  savedName: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  savedDate: {
    fontSize: 11,
  },
  savedActions: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  iconButton: {
    padding: 4,
  },
  savedPreview: {
    fontSize: 12,
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  savedButtons: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  smallButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    alignItems: "center",
  },
  smallButtonText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  editRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  editInput: {
    flex: 1,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    padding: Spacing.md,
    fontSize: 14,
  },
  editConfirm: {
    width: 40,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  saveModal: {
    width: "100%",
    maxWidth: 400,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing["2xl"],
  },
  saveModalTitle: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: Spacing.lg,
  },
  saveInput: {
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    padding: Spacing.lg,
    fontSize: 14,
    marginBottom: Spacing.lg,
  },
  saveModalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  saveModalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "center",
  },
  saveModalButtonText: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
