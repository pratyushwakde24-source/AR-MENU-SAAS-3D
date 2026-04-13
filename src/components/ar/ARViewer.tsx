'use client';

import { Suspense, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Stage, 
  useGLTF, 
  ContactShadows, 
  Environment,
} from '@react-three/drei';
import { ARButton, XR } from '@react-three/xr';
import { motion } from 'framer-motion';
import { X, Maximize2, RotateCcw } from 'lucide-react';

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

interface ARViewerProps {
  modelUrl: string;
  onClose: () => void;
  itemName: string;
}

export function ARViewer({ modelUrl, onClose, itemName }: ARViewerProps) {
  const actualUrl = modelUrl || 'https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/burger/model.gltf';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-white">{itemName}</h2>
          <p className="text-zinc-500 text-sm">3D & AR View (WebXR Enabled)</p>
        </div>
        <button 
          onClick={onClose}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Viewer Container */}
      <div className="flex-1 relative">
        {/* AR Button will be rendered here by @react-three/xr if session is available */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
           <ARButton 
             sessionInit={{ 
               requiredFeatures: ['hit-test'], 
               optionalFeatures: ['dom-overlay'],
               domOverlay: { root: typeof document !== 'undefined' ? document.body : undefined }
             }} 
             className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-2xl shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all !static !translate-x-0"
           >
              ENTERING AR MODE...
           </ARButton>
        </div>

        <Suspense fallback={
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
              <p className="text-zinc-400 font-medium tracking-tight">Syncing 3D Model...</p>
            </div>
          </div>
        }>
          <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1.5, 4], fov: 45 }}>
            <XR>
              <color attach="background" args={['#000000']} />
              <fog attach="fog" args={['#000000', 5, 15]} />
              
              <Stage environment="city" intensity={0.6} contactShadow={false}>
                <Model url={actualUrl} />
              </Stage>

              <ContactShadows 
                opacity={0.4} 
                scale={10} 
                blur={2.4} 
                far={10} 
                resolution={256} 
                color="#000000" 
              />
              
              <OrbitControls 
                makeDefault 
                minPolarAngle={0} 
                maxPolarAngle={Math.PI / 1.75} 
                enableDamping={true}
              />
              
              <Environment preset="city" />
            </XR>
          </Canvas>
        </Suspense>

        {/* Desktop UI for 3D View */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 w-full px-6">
          <div className="p-4 rounded-3xl bg-zinc-900/50 backdrop-blur-md border border-white/5 text-center max-w-sm">
             <p className="text-zinc-300 text-sm font-medium leading-relaxed">
               Click the <span className="text-blue-400 font-bold">START AR</span> button at the top on your mobile device to place this dish on your table.
             </p>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="p-4 bg-white/5 backdrop-blur-md rounded-full text-white border border-white/10 hover:bg-white/10 transition-colors">
               <RotateCcw className="w-5 h-5" />
             </button>
             <button className="px-8 py-4 bg-white text-black rounded-2xl font-black flex items-center gap-2 hover:bg-zinc-200 transition-all shadow-xl">
               <Maximize2 className="w-5 h-5" /> Fullscreen 3D
             </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-8 text-center bg-zinc-900/50 border-t border-white/5 shrink-0">
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em]">
          Augmented Reality Menu Platform • v1.0.4
        </p>
      </div>
    </motion.div>
  );
}
