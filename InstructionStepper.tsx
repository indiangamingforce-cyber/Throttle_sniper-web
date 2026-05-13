/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SubSection {
  title: string;
  items: string[];
}

export interface InstructionStep {
  id: string;
  title: string;
  description: string;
  subSteps: string[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  sections: SubSection[];
  detailedSteps?: InstructionStep[];
  softwareLinks?: { name: string; url: string }[];
  warnings?: string[];
}

export const GUIDE_DATA: Module[] = [
  {
    id: "module-1",
    title: "Software Debloating & Windows Optimization",
    description: "Strip away the bloat and reclaim your CPU cycles. This module focuses on making Windows as lean as possible for gaming.",
    icon: "Layout",
    sections: [
      {
        title: "The Clean Slate Protocol",
        items: [
          "Fresh Windows Installation vs. Factory Image (Why vanilla is better)",
          "Removing 'Garbage-ware' pre-installed by manufacturers",
          "Automated Debloating: Using safe, community-vetted scripts",
        ]
      },
      {
        title: "Background Service Mastery",
        items: [
          "Windows Telemetry & Privacy settings (What to turn off)",
          "Game Mode & Hardware Accelerated GPU Scheduling (HAGS)",
          "Startup Apps: Identifying the real performance killers",
        ]
      },
      {
        title: "Optimization Tools",
        items: [
          "Bulk Crap Uninstaller (BCU) for total removal",
          "Chris Titus Tech Windows Utility (The one-click fix)",
          "Autoruns for advanced startup management",
        ]
      }
    ],
    detailedSteps: [
      {
        id: "step-1",
        title: "Initial OS Environment Preparation",
        description: "Before applying any tweaks, we must ensure the operating system is in a stable state and restore points are active.",
        subSteps: [
          "Create a System Restore point named 'Pre-Optimization'",
          "Run 'sfc /scannow' in an admin command prompt to verify system integrity",
          "Disable Windows Fast Startup to ensure clean driver initialization",
          "Disconnect all non-essential USB peripherals"
        ]
      },
      {
        id: "step-2",
        title: "The Decrapifier Protocol",
        description: "Executing the core debloating scripts to strip away telemetry and pre-installed bloatware.",
        subSteps: [
          "Open PowerShell as Administrator",
          "Execute the Chris Titus Tech utility command",
          "Select the 'Desktop' preset for optimized background services",
          "Remove OneDrive and other pre-installed UWP apps"
        ]
      },
      {
        id: "step-3",
        title: "Direct-X & Registry Fine Tuning",
        description: "Advanced low-level optimizations to reduce input latency and stabilize CPU clock jitter.",
        subSteps: [
          "Apply the 'SystemResponsiveness' registry tweak",
          "Set the Win32PrioritySeparation value to 26 (Hex) for background service balance",
          "Force Hardware Accelerated GPU Scheduling via Windows Settings",
          "Clear the Windows Font Cache and Prefetch folder"
        ]
      }
    ],
    softwareLinks: [
      { name: "Chris Titus Tech Tool", url: "#" },
      { name: "BCUninstaller", url: "#" }
    ],
    warnings: [
      "Always create a System Restore point before running debloat scripts.",
      "Never disable Windows Update permanently; security patches are essential."
    ]
  },
  {
    id: "module-2",
    title: "Power Management & Undervolting",
    description: "Lower your temperatures without losing performance. Master the art of undervolting and custom power curves.",
    icon: "Zap",
    sections: [
      {
        title: "CPU Undervolting (ThrottleStop)",
        items: [
          "Understanding Voltage Offset: The key to cooler CPUs",
          "Setting up Profiles: Performance vs. Battery vs. Silent",
          "SpeedShift and Turbo Ratio Limit adjustments",
        ]
      },
      {
        title: "GPU Curve Optimization",
        items: [
          "MSI Afterburner: Creating a voltage-to-frequency curve",
          "Finding the 'Sweet Spot' for your specific chip (Stability testing)",
          "Memory Overclocking: Getting extra FPS for free",
        ]
      },
      {
        title: "Advanced Power Plans",
        items: [
          "Enabling the 'Ultimate Performance' power plan",
          "Processor Power Management settings in Control Panel",
          "Registry tweaks for hidden power settings",
        ]
      }
    ],
    detailedSteps: [
      {
        id: "v-step-1",
        title: "ThrottleStop Configuration",
        description: "Setting up the master control interface for CPU voltage and clock speed management.",
        subSteps: [
          "Download and extract ThrottleStop to C:\\Tools",
          "Disable 'VBS' in Windows to allow third-party undervolting",
          "Open FOVR/FIVR window and enable 'Unlock Adjustable Voltage'",
          "Set -100mV offset for CPU Core and Cache as a starting point"
        ]
      },
      {
        id: "v-step-2",
        title: "GPU Voltage/Freq Curve Calibration",
        description: "Using MSI Afterburner to cap voltage while maintaining peak factory frequencies.",
        subSteps: [
          "Open MSI Afterburner and press CTRL+F for the curve editor",
          "Identify the stock frequency at 0.900V",
          "Flatten the curve beyond 0.900V to effectively cap voltage",
          "Stress test using Heaven Benchmark for 20 minutes"
        ]
      },
      {
        id: "v-step-3",
        title: "Stability Verification Cycle",
        description: "Ensuring the new voltage profiles are 100% stable under varying thermal loads.",
        subSteps: [
          "Run OCCT CPU test for 1 hour",
          "Verify no WHEA errors in HWiNFO64",
          "Perform a cold-boot test to ensure profile persistence",
          "Benchmark Cinebench R23 and compare scores vs stock"
        ]
      }
    ],
    softwareLinks: [
      { name: "ThrottleStop", url: "#" },
      { name: "MSI Afterburner", url: "#" }
    ],
    warnings: [
      "Undervolting is safe but can cause BSODs during testing. Undervolt in small increments (-5mV to -10mV).",
      "Ensure your charger is plugged in when applying high-performance profiles."
    ]
  },
  {
    id: "module-3",
    title: "Hardware Maintenance & Thermal Solutions",
    description: "Get hands-on with your machine. Learn to clean, repaste, and handle your laptop chassis like a pro.",
    icon: "Wrench",
    sections: [
      {
        title: "The Workshop Setup",
        items: [
          "Essential Toolkit: PH0/PH1 screwdrivers and non-marring pry tools",
          "Anti-static safety and battery disconnection (Critical first step)",
          "The 'Legion Clip' vs 'ROG Prying' techniques",
        ]
      },
      {
        title: "Deep Fan Cleaning",
        items: [
          "Safe compressed air usage (Blocking the fans from spinning)",
          "Removing stubborn dust with soft brushes and isopropyl alcohol",
          "Fin cleaning: The hidden bottleneck of laptop thermals",
        ]
      },
      {
        title: "Thermal Interface Replacement",
        items: [
          "Thermal Paste Selection: Kryonaut vs. PTM7950 (The Legion King)",
          "Liquid Metal Warning for ROG users (Conductivity and spill risk)",
          "Application patterns: Dot, X, or Spread?",
        ]
      }
    ],
    detailedSteps: [
      {
        id: "h-step-1",
        title: "Chassis Entry & Safety",
        description: "Safely removing the backplate without snapping plastic clips or damaging components.",
        subSteps: [
          "Identify and organize all screws (Note different lengths!)",
          "Use a plastic guitar pick to start prying from the rear vents",
          "IMMEDIATELY disconnect the battery before touching the motherboard",
          "Ground yourself using an anti-static wrist strap"
        ]
      },
      {
        id: "h-step-2",
        title: "Heatsink Assembly Removal",
        description: "Loosening the cooling system to access the CPU and GPU dies.",
        subSteps: [
          "Follow the numeric sequence etched on the heatsink screws",
          "Lift the heatsink vertically to avoid horizontal shear on thermal pads",
          "Clean old paste with 99% Isopropyl Alcohol and coffee filters",
          "Inspect thermal pads for brittleness and replace if necessary"
        ]
      },
      {
        id: "h-step-3",
        title: "Premium TIM Application",
        description: "Applying Phase Change Material or high-performance paste for maximum heat transfer.",
        subSteps: [
          "Cut PTM7950 to the exact size of the silicon die",
          "Apply the 'Honeywell' pad and remove the protective plastic",
          "Re-mount heatsink following the reverse numeric order",
          "Verify fan headers are reconnected before closing the chassis"
        ]
      }
    ],
    warnings: [
      "Opening your laptop may void your warranty in some regions. Check local laws.",
      "NEVER use liquid metal unless you are an expert and your heatsink is nickel-plated."
    ]
  },
  {
    id: "module-4",
    title: "Brand-Specific Tweaks & BIOS Mastery",
    description: "Unlock the hidden potential of ASUS and Lenovo hardware with specialized software and BIOS settings.",
    icon: "Settings",
    sections: [
      {
        title: "ASUS ROG Specifics",
        items: [
          "Replacing Armoury Crate with G-Helper (The lightweight savior)",
          "Aura Sync and Anime Matrix control without the bloat",
          "Manual Fan Curves: Finding the noise/temp balance",
        ]
      },
      {
        title: "Lenovo Legion Specifics",
        items: [
          "Lenovo Vantage vs. Lenovo Legion Toolkit (LLT)",
          "Configuring 'Vantage Edge' features: Hybrid Mode vs. dGPU Only",
          "Bios Tweaks: Enabling 'Overclocking' and 'Legion Performance' modes",
        ]
      },
      {
        title: "Universal BIOS Optimizations",
        items: [
          "MUX Switch: Direct-to-GPU vs Optimus performance gap",
          "Disabling VBS (Virtualization-Based Security) for a 5-10% FPS boost",
          "XMP/DOCP profiles for faster memory response",
        ]
      }
    ],
    detailedSteps: [
      {
        id: "b-step-1",
        title: "Armoury Crate Decoupling (ASUS Only)",
        description: "Migrating from the heavy Armoury Crate suite to the community-favorite G-Helper.",
        subSteps: [
          "Run the official ASUS Armoury Crate Uninstall Tool",
          "Download G-Helper and set it to run on startup",
          "Configure 'Stop all ASUS Services' in G-Helper Extra settings",
          "Define custom fan curves for 'Silent' and 'Performance' modes"
        ]
      },
      {
        id: "b-step-2",
        title: "Legion Toolkit Mastery (Lenovo Only)",
        description: "Bypassing Lenovo Vantage to access lower-level power limits and custom profiles.",
        subSteps: [
          "Disable 'Lenovo Vantage' service in services.msc",
          "Install Lenovo Legion Toolkit (LLT) from GitHub",
          "Enable 'GPU Overclocking' in the LLT performance profile",
          "Set up automated profile switching based on AC power status"
        ]
      },
      {
        id: "b-step-3",
        title: "Low-Level BIOS Overrides",
        description: "Accessing hidden BIOS menus to enable XMP and disable security layer performance penalties.",
        subSteps: [
          "Enter BIOS (F2/Delete) and enable 'Advanced Mode'",
          "Disable 'Intel Virtualization Technology' if not using VMs",
          "Toggle MUX switch to 'Discrete GPU' for 15% FPS boost",
          "Enable 'Fast Boot' to bypass redundant POST checks"
        ]
      }
    ],
    softwareLinks: [
      { name: "G-Helper (for ASUS)", url: "#" },
      { name: "Lenovo Legion Toolkit", url: "#" }
    ],
    warnings: [
      "Incorrect BIOS settings can lead to boot loops. Always know how to clear your CMOS.",
      "Switching to 'dGPU Only' mode improves FPS but drastically reduces battery life."
    ]
  }
];
