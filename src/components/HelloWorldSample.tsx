import { ReactElement, createElement, useState } from "react";

export interface HelloWorldSampleProps {
    sampleText?: string;
}

type Tone = "blue" | "cyan" | "purple" | "teal";

interface Workspace {
    title: string;
    description: string;
    icon: string;
    tone: Tone;
}

interface EntityGroup {
    title: string;
    tone: Tone;
    icon: string;
    items: Array<{ label: string; icon: string }>;
}

function Icon({ name, className }: { name: string; className?: string }): ReactElement {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        strokeWidth: 2
    };

    switch (name) {
        case "home":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M3 10.8 12 3l9 7.8" />
                    <path {...common} d="M5.5 10.2V21h5.1v-6h2.8v6h5.1V10.2" />
                </svg>
            );
        case "cube":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4z" />
                    <path {...common} d="M4 7.4 12 12l8-4.6M12 12v9.2" />
                </svg>
            );
        case "database":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <ellipse {...common} cx="12" cy="5" rx="8" ry="3" />
                    <path {...common} d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
                </svg>
            );
        case "nodes":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <rect {...common} x="9" y="3" width="6" height="6" rx="1" />
                    <rect {...common} x="3" y="15" width="6" height="6" rx="1" />
                    <rect {...common} x="15" y="15" width="6" height="6" rx="1" />
                    <path {...common} d="M12 9v3M6 15v-3h12v3" />
                </svg>
            );
        case "factory":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M3 21V9l5 3V8l5 4V7l8 5v9z" />
                    <path {...common} d="M6 21v-4h4v4M14 21v-4h4v4" />
                </svg>
            );
        case "gauge":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M4 17a8 8 0 1 1 16 0" />
                    <path {...common} d="M12 17l4-5M4 20h16" />
                    <path {...common} d="M7 14h.01M12 10h.01M17 14h.01" />
                </svg>
            );
        case "settings":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path
                        {...common}
                        d="M12 3l1.5 2.6 3 .7.4 3 2.1 2.2-1.5 2.7.4 3-2.9 1.1-1.5 2.7h-3L9 18.3l-2.9-1.1.4-3L5 11.5l2.1-2.2.4-3 3-.7z"
                    />
                    <circle {...common} cx="12" cy="12" r="3" />
                </svg>
            );
        case "layout":
            return (
                <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
                    <rect {...common} x="7" y="8" width="50" height="48" rx="3" />
                    <path {...common} d="M7 19h50M18 27h10v10H18zM36 27h12v10H36zM18 43h10v9H18zM36 43h12v9H36z" />
                    <path {...common} d="M12 27h5M12 35h5M12 43h5M12 51h5M45 14h1M51 14h1" />
                </svg>
            );
        case "clipboard":
            return (
                <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
                    <rect {...common} x="13" y="9" width="38" height="48" rx="3" />
                    <path {...common} d="M25 9h14v13l-7-4-7 4zM22 30l4 4 8-9M22 42l4 4 8-9M39 31h10M39 43h10" />
                </svg>
            );
        case "blocks":
            return (
                <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
                    <path {...common} d="M11 14 28 4l17 10v20L28 44 11 34z" />
                    <path {...common} d="m28 4 17 10-17 10-17-10M28 24v20M45 26l10 6v16L39 58l-11-7" />
                    <path {...common} d="m39 38 16-10M39 38v20" />
                </svg>
            );
        case "kpi":
            return (
                <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
                    <circle {...common} cx="27" cy="27" r="20" />
                    <path {...common} d="m42 42 14 14M18 36V26M27 36V19M36 36V14" />
                </svg>
            );
        case "search":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <circle {...common} cx="10" cy="10" r="6" />
                    <path {...common} d="m15 15 6 6" />
                </svg>
            );
        case "person":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <circle {...common} cx="12" cy="7" r="4" />
                    <path {...common} d="M5 21v-2a7 7 0 0 1 14 0v2" />
                </svg>
            );
        case "arrow":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            );
        case "chevron":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="m9 18 6-6-6-6" />
                </svg>
            );
        case "down":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="m7 10 5 5 5-5" />
                </svg>
            );
        case "check":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="m6 12 4 4 8-9" />
                </svg>
            );
        case "barcode":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M4 5v14M7 5v14M11 5v14M14 5v14M18 5v14M21 5v14" />
                </svg>
            );
        case "spark":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M12 3v18M4 8l16 8M20 8 4 16" />
                </svg>
            );
        case "briefcase":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <rect {...common} x="4" y="7" width="16" height="12" rx="2" />
                    <path {...common} d="M9 7V5h6v2M4 12h16" />
                </svg>
            );
        case "wrench":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M14 6a5 5 0 0 0 4 4L8 20l-4-4L14 6z" />
                    <path {...common} d="m7 17-2 2" />
                </svg>
            );
        case "clock":
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <circle {...common} cx="12" cy="12" r="8" />
                    <path {...common} d="M12 7v5l4 2" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
                    <path {...common} d="M12 3v18M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" />
                </svg>
            );
    }
}

const workspaces: Workspace[] = [
    {
        title: "Navigation",
        description: "Explore and navigate your digital workspace.",
        icon: "layout",
        tone: "blue"
    },
    {
        title: "Comparison",
        description: "Compare models and review differences.",
        icon: "clipboard",
        tone: "purple"
    },
    {
        title: "As-Built",
        description: "Inspect the as-built structure and assets.",
        icon: "blocks",
        tone: "cyan"
    },
    {
        title: "KPI",
        description: "Analyze performance and key indicators.",
        icon: "kpi",
        tone: "blue"
    }
];

const entityGroups: EntityGroup[] = [
    {
        title: "Material",
        tone: "blue",
        icon: "cube",
        items: [
            { label: "Part Number", icon: "nodes" },
            { label: "Serial Number", icon: "barcode" }
        ]
    },
    {
        title: "Quality",
        tone: "cyan",
        icon: "search",
        items: [
            { label: "Characteristic", icon: "spark" },
            { label: "Non Conf.", icon: "factory" },
            { label: "Feature", icon: "cube" }
        ]
    },
    {
        title: "Order",
        tone: "purple",
        icon: "clipboard",
        items: [
            { label: "Work Order", icon: "settings" },
            { label: "Operation", icon: "settings" },
            { label: "Step", icon: "spark" },
            { label: "Work Instr.", icon: "clipboard" }
        ]
    },
    {
        title: "Equipment",
        tone: "blue",
        icon: "factory",
        items: [
            { label: "Plant", icon: "factory" },
            { label: "Equipment", icon: "briefcase" },
            { label: "Tool", icon: "wrench" },
            { label: "Fixture", icon: "factory" },
            { label: "Process Par.", icon: "settings" }
        ]
    },
    {
        title: "Personnel",
        tone: "teal",
        icon: "person",
        items: [
            { label: "Group", icon: "nodes" },
            { label: "Operator", icon: "factory" },
            { label: "Shift", icon: "clock" },
            { label: "Certification", icon: "settings" }
        ]
    }
];

const defaultOpenEntityGroups = entityGroups.map(group => group.title);

export function HelloWorldSample(_props: HelloWorldSampleProps): ReactElement {
    const [selectedWorkspaceTitle, setSelectedWorkspaceTitle] = useState("Navigation");
    const [openEntityGroups, setOpenEntityGroups] = useState<string[]>(defaultOpenEntityGroups);
    const selectedWorkspace = workspaces.find(workspace => workspace.title === selectedWorkspaceTitle) ?? workspaces[0];

    const toggleEntityGroup = (title: string): void => {
        setOpenEntityGroups(current =>
            current.includes(title) ? current.filter(openTitle => openTitle !== title) : [...current, title]
        );
    };

    return (
        <section className="dlb-widget" aria-label="DigitalLogBook Workspace">
            <div className="dlb-content">
                <div className="dlb-breadcrumb">
                    <button type="button">
                        <span className="dlb-back-arrow">←</span>
                        Back
                    </button>
                    <span />
                    <p>Homepage</p>
                </div>

                <div className="dlb-hero">
                    <h2>DigitalLogBook Workspace</h2>
                    <p>Choose a workspace and start your analysis.</p>
                </div>

                <div className="dlb-workspace-grid">
                    {workspaces.map(workspace => {
                        const isSelected = workspace.title === selectedWorkspaceTitle;

                        return (
                            <button
                                className={`dlb-workspace-card tone-${workspace.tone}${
                                    isSelected ? " is-selected" : ""
                                }`}
                                key={workspace.title}
                                onClick={() => setSelectedWorkspaceTitle(workspace.title)}
                                type="button"
                            >
                                <div className="dlb-workspace-icon">
                                    <Icon name={workspace.icon} />
                                </div>
                                <div className="dlb-workspace-copy">
                                    <h3>{workspace.title}</h3>
                                    <p>{workspace.description}</p>
                                </div>
                                <span className="dlb-round-action">
                                    <Icon name="arrow" />
                                </span>
                                {isSelected ? (
                                    <div className="dlb-check">
                                        <Icon name="check" />
                                    </div>
                                ) : null}
                            </button>
                        );
                    })}
                </div>

                <div className="dlb-selected-row">
                    <div className="dlb-line" />
                    <div className="dlb-selected-pill">
                        <Icon name={selectedWorkspace.icon} />
                        <span>Selected workspace:</span>
                        <strong>{selectedWorkspace.title}</strong>
                    </div>
                    <div className="dlb-line" />
                </div>

                {selectedWorkspaceTitle === "Navigation" ? (
                    <section className="dlb-entity-panel">
                        <div className="dlb-section-title">
                            <h2>Entity Selection</h2>
                            <p>Choose an entity type to focus your analysis.</p>
                        </div>

                        <div className="dlb-entity-grid">
                            {entityGroups.map(group => (
                                <article
                                    className={`dlb-entity-card tone-${group.tone}${
                                        openEntityGroups.includes(group.title) ? " is-open" : " is-closed"
                                    }`}
                                    key={group.title}
                                >
                                    <button
                                        aria-expanded={openEntityGroups.includes(group.title)}
                                        className="dlb-entity-header"
                                        onClick={() => toggleEntityGroup(group.title)}
                                        type="button"
                                    >
                                        <div className="dlb-entity-title">
                                            <Icon name={group.icon} />
                                            <h3>{group.title}</h3>
                                        </div>
                                        <Icon name="down" />
                                    </button>
                                    {openEntityGroups.includes(group.title) ? (
                                        <div className="dlb-entity-list">
                                            {group.items.map(item => (
                                                <button type="button" key={item.label}>
                                                    <span className="dlb-item-icon">
                                                        <Icon name={item.icon} />
                                                    </span>
                                                    <span>{item.label}</span>
                                                    <Icon name="chevron" />
                                                </button>
                                            ))}
                                        </div>
                                    ) : null}
                                </article>
                            ))}
                        </div>
                    </section>
                ) : null}
            </div>
        </section>
    );
}
