import { useState } from 'react';
import {
  ScreenHeader, SectionHeader, Divider,
  Button, Card, Badge,
  Input, Textarea, Select,
  Progress, StatusDot, Pill,
  Toggle, SegmentedControl,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  Kbd, Checkbox, RadioGroup, Slider, Skeleton, InputGroup,
} from 'even-toolkit/web';

const selectOptions = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
];

const tableData = [
  { name: 'Button', category: 'Primitive', variants: 5 },
  { name: 'Card', category: 'Primitive', variants: 3 },
  { name: 'NavBar', category: 'Layout', variants: 1 },
  { name: 'Dialog', category: 'Feedback', variants: 1 },
];

export function PrimitivesScreen() {
  const [inputVal, setInputVal] = useState('');
  const [textareaVal, setTextareaVal] = useState('');
  const [selectVal, setSelectVal] = useState('react');
  const [progress, setProgress] = useState(60);
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);
  const [segment, setSegment] = useState('daily');
  const [pills, setPills] = useState(['React', 'TypeScript', 'Tailwind', 'Vite']);
  const [checkA, setCheckA] = useState(true);
  const [checkB, setCheckB] = useState(false);
  const [checkC, setCheckC] = useState(false);
  const [radio, setRadio] = useState('option1');
  const [sliderVal, setSliderVal] = useState(50);
  const [groupInput, setGroupInput] = useState('');

  return (
    <>
      <ScreenHeader title="Primitives" subtitle="21 foundational components" />

      {/* Buttons */}
      <SectionHeader title="Button" />
      <div className="flex flex-col gap-3">
        <Button variant="highlight">Highlighted Button</Button>
        <Button variant="default">Normal Button</Button>
        <Button variant="danger">Negative Button</Button>
        <Button variant="ghost">Ghost Button</Button>
        <Button variant="secondary">Secondary Button</Button>
      </div>
      <div className="flex gap-2 mt-3">
        <Button size="sm">Small</Button>
        <Button size="sm" variant="default">Small</Button>
        <Button disabled>Disabled</Button>
      </div>

      <Divider variant="spaced" />

      {/* Card */}
      <SectionHeader title="Card" />
      <div className="flex flex-col gap-3">
        <Card variant="default">
          <p className="text-[15px] tracking-[-0.15px] mb-1">Default</p>
          <p className="text-[13px] tracking-[-0.13px] text-text-dim">Standard card surface</p>
        </Card>
        <Card variant="elevated">
          <p className="text-[15px] tracking-[-0.15px] mb-1">Elevated</p>
          <p className="text-[13px] tracking-[-0.13px] text-text-dim">With shadow elevation</p>
        </Card>
        <Card variant="interactive">
          <p className="text-[15px] tracking-[-0.15px] mb-1">Interactive</p>
          <p className="text-[13px] tracking-[-0.13px] text-text-dim">Tap to see effect</p>
        </Card>
      </div>

      <Divider variant="spaced" />

      {/* Badge */}
      <SectionHeader title="Badge" />
      <div className="flex flex-wrap gap-2">
        <Badge variant="neutral">Neutral</Badge>
        <Badge variant="positive">Positive</Badge>
        <Badge variant="negative">Negative</Badge>
        <Badge variant="accent">Accent</Badge>
      </div>

      <Divider variant="spaced" />

      {/* Input / Textarea / Select */}
      <SectionHeader title="Input / Textarea / Select" />
      <div className="flex flex-col gap-3">
        <Input placeholder="Type something..." value={inputVal} onChange={(e) => setInputVal(e.target.value)} />
        <Textarea placeholder="Write a longer message..." value={textareaVal} onChange={(e) => setTextareaVal(e.target.value)} />
        <Select options={selectOptions} value={selectVal} onValueChange={setSelectVal} />
      </div>

      <Divider variant="spaced" />

      {/* Checkbox (NEW) */}
      <SectionHeader title="Checkbox" />
      <div className="flex flex-col gap-3">
        <Checkbox checked={checkA} onChange={setCheckA} label="Notifications enabled" />
        <Checkbox checked={checkB} onChange={setCheckB} label="Dark mode" />
        <Checkbox checked={checkC} onChange={setCheckC} label="Auto-sync" />
        <Checkbox checked={false} onChange={() => {}} label="Disabled" disabled />
      </div>

      <Divider variant="spaced" />

      {/* RadioGroup (NEW) */}
      <SectionHeader title="RadioGroup" />
      <RadioGroup
        options={[
          { value: 'option1', label: 'English' },
          { value: 'option2', label: 'Italian' },
          { value: 'option3', label: 'Chinese' },
        ]}
        value={radio}
        onChange={setRadio}
      />
      <p className="text-[13px] tracking-[-0.13px] text-text-dim mt-2">Selected: {radio}</p>

      <Divider variant="spaced" />

      {/* Slider (NEW) */}
      <SectionHeader title="Slider" />
      <div className="flex flex-col gap-4">
        <Slider value={sliderVal} onChange={setSliderVal} min={0} max={100} />
        <span className="text-[13px] tracking-[-0.13px] text-text-dim">Value: {sliderVal}</span>
        <Slider
          value={sliderVal}
          onChange={setSliderVal}
          min={0}
          max={100}
          leftIcon={<svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor"><rect x={8} y={8} width={8} height={8} /></svg>}
          rightIcon={<svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor"><rect x={4} y={4} width={16} height={16} /></svg>}
        />
      </div>

      <Divider variant="spaced" />

      {/* InputGroup (NEW) */}
      <SectionHeader title="InputGroup" />
      <InputGroup>
        <Input placeholder="Search ticker..." value={groupInput} onChange={(e) => setGroupInput(e.target.value)} />
        <Select options={[{ value: '1d', label: '1D' }, { value: '1w', label: '1W' }, { value: '1m', label: '1M' }]} value="1d" className="w-20" />
        <Button size="sm">Add</Button>
      </InputGroup>

      <Divider variant="spaced" />

      {/* Skeleton (NEW) */}
      <SectionHeader title="Skeleton" />
      <div className="flex flex-col gap-3">
        <Skeleton width="100%" height={16} />
        <Skeleton width="75%" height={16} />
        <Skeleton width="50%" height={16} />
        <div className="flex gap-3 items-center">
          <Skeleton width={40} height={40} rounded="full" />
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton width="60%" height={14} />
            <Skeleton width="40%" height={12} />
          </div>
        </div>
      </div>

      <Divider variant="spaced" />

      {/* Progress */}
      <SectionHeader title="Progress" />
      <div className="flex flex-col gap-3">
        <Progress value={progress} />
        <input type="range" min={0} max={100} value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="w-full" />
        <span className="text-[13px] tracking-[-0.13px] text-text-dim">{progress}%</span>
      </div>

      <Divider variant="spaced" />

      {/* StatusDot */}
      <SectionHeader title="StatusDot" />
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <StatusDot connected={true} />
          <span className="text-[15px] tracking-[-0.15px]">Connected</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusDot connected={false} />
          <span className="text-[15px] tracking-[-0.15px]">Disconnected</span>
        </div>
      </div>

      <Divider variant="spaced" />

      {/* Pill */}
      <SectionHeader title="Pill" />
      <div className="flex flex-wrap gap-2">
        {pills.map((p) => (
          <Pill key={p} label={p} onRemove={() => setPills((prev) => prev.filter((x) => x !== p))} />
        ))}
        <Pill label="Static" />
      </div>

      <Divider variant="spaced" />

      {/* Toggle */}
      <SectionHeader title="Toggle" />
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Toggle checked={toggleA} onChange={setToggleA} />
          <span className="text-[15px] tracking-[-0.15px]">{toggleA ? 'On' : 'Off'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Toggle checked={toggleB} onChange={setToggleB} />
          <span className="text-[15px] tracking-[-0.15px]">{toggleB ? 'On' : 'Off'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Toggle checked={false} onChange={() => {}} disabled />
          <span className="text-[15px] tracking-[-0.15px] text-text-dim">Disabled</span>
        </div>
      </div>

      <Divider variant="spaced" />

      {/* SegmentedControl */}
      <SectionHeader title="SegmentedControl" />
      <div className="flex flex-col gap-3">
        <SegmentedControl options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }]} value={segment} onValueChange={setSegment} />
        <SegmentedControl size="small" options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }]} value={segment} onValueChange={setSegment} />
      </div>

      <Divider variant="spaced" />

      {/* Table */}
      <SectionHeader title="Table" />
      <Table>
        <TableHeader>
          <TableRow><TableHead>Component</TableHead><TableHead>Category</TableHead><TableHead>Variants</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.name}><TableCell>{row.name}</TableCell><TableCell>{row.category}</TableCell><TableCell>{row.variants}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>

      <Divider variant="spaced" />

      {/* Kbd */}
      <SectionHeader title="Kbd" />
      <div className="flex items-center gap-1">
        <Kbd>Cmd</Kbd><span className="text-text-dim">+</span><Kbd>Shift</Kbd><span className="text-text-dim">+</span><Kbd>K</Kbd>
      </div>

      <Divider variant="spaced" />

      {/* Divider */}
      <SectionHeader title="Divider" />
      <p className="text-[13px] tracking-[-0.13px] text-text-dim mb-2">Default:</p>
      <Divider />
      <p className="text-[13px] tracking-[-0.13px] text-text-dim mt-4 mb-2">Spaced:</p>
      <Divider variant="spaced" />
      <p className="text-[13px] tracking-[-0.13px] text-text-dim">Content below</p>
    </>
  );
}
