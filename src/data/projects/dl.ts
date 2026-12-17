import { buildDomainProjects, CompactProjectSeed } from './builder';

const DL_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['3D Point-Cloud LiDAR Pedestrians Tracker', 'Autonomous Mobility', 'occluded pedestrians vanishing behind parked delivery vans', 'runs PillarNet + Kalman Hungarian tracking across 64-beam LiDAR sweeps at 30 FPS', 'graph', ['PyTorch', 'CUDA', 'TensorRT', 'ROS2']],
  ['Retinal OCT Macular Fluid Segmenter', 'Ophthalmology AI', 'subjective manual thickness measurements across longitudinal patient visits', 'segments subretinal fluid layers via Swin-UNETR with volumetric progression charts', 'dashboard', ['MONAI', 'PyTorch', 'DICOM', 'React']],
  ['PCB Solder-Joint Micro-Defect Vision', 'Electronics Assembly', 'tombstoning and cold-solder escapes on 0201 SMD boards', 'inspects 4K coaxial AOI frames using Siamese ViT anomaly attention maps', 'pipeline', ['PyTorch', 'ONNX', 'OpenCV', 'C++']],
  ['Real-Time Sign Language Pose Translator', 'Accessibility Media', 'communication barriers for deaf callers on standard video calls', 'decodes spatial-temporal hand/face landmarks into fluid captioned glosses', 'analytics'],
  ['Multispectral Crop Disease Segmenter', 'Drone Agronomy', 'late fungal blight detection after visual leaf necrosis spreads', 'segments early chlorophyll stress from 5-band UAV orthomosaics', 'dashboard', ['PyTorch', 'GDAL', 'FastAPI']],
  ['Audio Deepfake & Voice-Clone Detector', 'Banking Call Centers', 'synthetic voice impersonation bypassing legacy voiceprint IVRs', 'inspects RawNet3 + WavLM spectral phase artifacts in 250 ms audio chunks', 'terminal', ['PyTorch', 'Torchaudio', 'Triton']],
  ['Subsea Pipeline Corrosion Masking Net', 'Offshore Inspection', 'noisy turbidity obscuring ROV weld inspection footage', 'enhances underwater visibility via Zero-DCE before segmenting pitting corrosion', 'pipeline'],
  ['Chest X-Ray Pneumothorax Triage ViT', 'Radiology Workflows', 'stat portable chest films sitting unread for hours overnight', 'flags urgent pleural line collapse with Grad-CAM heatmaps directly on PACS worklists', 'dashboard', ['PyTorch', 'MONAI', 'Orthanc']],
  ['Warehouse Forklift Blind-Spot Depth Net', 'Industrial Safety', 'reversing collisions in noisy narrow-aisle distribution bays', 'estimates monocular metric depth and triggers proportional strobe braking alerts', 'graph'],
  ['Satellite Building Footprint Change Net', 'Urban Planning & Tax', 'unpermitted structural additions missed between 5-year aerial surveys', 'runs bi-temporal Siamese ConvNeXt change detection across 30cm orbital imagery', 'analytics', ['PyTorch', 'Rasterio', 'PostGIS']],
];

const DL_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = DL_CORE[i % DL_CORE.length];
  const cycle = Math.floor(i / DL_CORE.length);
  const archTags = ['', 'FP16 TensorRT', 'Sparse ViT', 'Multi-Head', 'Quantized INT8', 'Edge-NPU', 'ConvNeXt-V2', 'Swin-Tiny', 'Distilled', 'ONNX-RT'];
  const suffix = cycle === 0 ? '' : ` (${archTags[cycle]})`;
  return {
    title: `${base[0]}${suffix}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} with automated tensor calibration pass #${cycle + 1}`,
    layout: base[4],
    metricA: ['mAP / Dice', `${(0.91 + (i % 7) * 0.01).toFixed(2)}`],
    metricB: ['Frame Latency', `${(6.5 + (i % 12) * 1.4).toFixed(1)} ms`],
    modules: ['Tensor Ingest', 'Backbone Net', 'Grad-CAM Map', 'Edge Runtime'],
    techStack: base[5],
  };
});

export const DL_PROJECTS = buildDomainProjects('dl', 'dl', DL_SEEDS);
