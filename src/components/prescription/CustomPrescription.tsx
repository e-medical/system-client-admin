import { useEffect, useState } from 'react';
import { Type, FileText, Calendar, Minus, Heading } from 'lucide-react';
import PrescriptionHeader from './PrescriptionHeader.tsx';

// Define the shape of a component
interface CanvasComponent {
    id: string;
    type: string;
    text: string;
}

// Generate unique IDs without uuid
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Draggable item in sidebar
const DraggableSidebarItem = ({ id, label, icon: Icon }: {
    id: string;
    label: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
}) => {
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData('text/plain', id);
        e.dataTransfer.effectAllowed = 'copy';
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="border px-2 py-1 bg-white rounded shadow cursor-move text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors"
        >
            <Icon size={16} className="text-gray-600" />
            {label}
        </div>
    );
};

// Fixed Sidebar
const Sidebar = () => (
    <div className="fixed left-0 top-0 w-60 h-screen p-3 bg-gray-100 shadow-md z-10 flex flex-col">
        <h2 className="text-base font-semibold mb-2">Components</h2>
        <div className="space-y-3">
            <DraggableSidebarItem id="text" label="Text Field" icon={Type} />
            <DraggableSidebarItem id="input" label="Input Field" icon={FileText} />
            <DraggableSidebarItem id="date" label="Date Picker" icon={Calendar} />
            <DraggableSidebarItem id="divider" label="Divider" icon={Minus} />
            <DraggableSidebarItem id="header" label="Section Header" icon={Heading} />
            <DraggableSidebarItem id="rx" label="RX Section" icon={Heading} />
            <DraggableSidebarItem id="lx" label="LX Section" icon={Heading} />
        </div>
    </div>
);

// Render components inside canvas
const ComponentRenderer = ({ component, onRemove }: {
    component: CanvasComponent;
    onRemove: (id: string) => void;
}) => {
    return (
        <div
            className="relative p-2 resize rounded overflow-auto group"
            style={{
                resize: 'both',
                overflow: 'auto',
                minHeight: '20px',
                minWidth: '50px',
            }}
        >
            <button
                className="absolute top-0 right-0 text-red-500 text-xs p-1 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => onRemove(component.id)}
            >
                ✕
            </button>

            {component.type === 'text' && (
                <p contentEditable className="text-lg text-gray-700 focus:outline-none w-full h-full">
                    {component.text || 'text'}
                </p>
            )}
            {component.type === 'input' && (
                <input type="text" className="px-2 py-1 w-full h-full focus:outline-none border-b border-black" />
            )}
            {component.type === 'date' && (
                <input type="date" className="px-2 py-1 w-full h-full focus:outline-none" />
            )}
            {component.type === 'divider' && <hr className="my-2 border-gray-300" />}
            {component.type === 'header' && (
                <h2 contentEditable className="text-lg font-bold focus:outline-none w-full h-full">
                    {component.text || 'Section Title'}
                </h2>
            )}
            {component.type === 'rx' && (
                <h2 contentEditable className="text-lg font-bold focus:outline-none w-full h-full text-blue-700">
                    {component.text || 'RX'}
                </h2>
            )}
            {component.type === 'lx' && (
                <h2 contentEditable className="text-lg font-bold focus:outline-none w-full h-full text-green-700">
                    {component.text || 'LX'}
                </h2>
            )}
        </div>
    );
};

// Canvas Area
const PrescriptionCanvas = ({ components, onRemove, onDrop }: {
    components: CanvasComponent[];
    onRemove: (id: string) => void;
    onDrop: (componentType: string) => void;
}) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsDragging(false);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const componentType = e.dataTransfer.getData('text/plain');
        if (componentType) {
            onDrop(componentType);
        }
    };

    return (
        <div className="flex justify-center w-full mt-5">
            <div
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`p-6 bg-white border space-y-4 rounded shadow-sm max-w-2xl w-full mx-4 ${
                    isDragging ? 'border-blue-400 border-2 bg-blue-50' : ''
                }`}
            >
                <PrescriptionHeader />
                {components.length === 0 ? (
                    <p className="text-gray-400 italic">Drag and drop components from the sidebar.</p>
                ) : (
                    components.map((comp) => (
                        <ComponentRenderer key={comp.id} component={comp} onRemove={onRemove} />
                    ))
                )}
            </div>
        </div>
    );
};

// Main Component
const CustomPrescription = () => {
    const [components, setComponents] = useState<CanvasComponent[]>([]);

    useEffect(() => {
        // Uncomment if you want to use localStorage
        // const saved = localStorage.getItem('prescriptionComponents');
        // if (saved) {
        //   setComponents(JSON.parse(saved));
        // }
    }, []);

    const handleDrop = (componentType: string) => {
        const newComponent: CanvasComponent = {
            id: generateId(),
            type: componentType,
            text: '',
        };
        setComponents((prev) => [...prev, newComponent]);
    };

    const handleRemove = (id: string) => {
        setComponents((prev) => prev.filter((c) => c.id !== id));
    };

    const handleSave = () => {
        // Uncomment if you want to use localStorage
        // localStorage.setItem('prescriptionComponents', JSON.stringify(components));
        alert('Template saved! (Note: localStorage not available in this demo)');
    };

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset the canvas?')) {
            setComponents([]);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50 pl-60">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <div className="flex justify-end space-x-4 px-6 pt-4">
                    <button
                        className="bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600"
                        onClick={handleSave}
                    >
                        Save Template
                    </button>
                    <button
                        className="bg-red-500 text-white px-4 py-2 rounded shadow hover:bg-red-600"
                        onClick={handleReset}
                    >
                        Reset Template
                    </button>
                </div>
                <PrescriptionCanvas
                    components={components}
                    onRemove={handleRemove}
                    onDrop={handleDrop}
                />
            </div>
        </div>
    );
};

export default CustomPrescription;