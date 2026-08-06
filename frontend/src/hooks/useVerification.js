import { useState, useCallback } from 'react';
import { verifyAPI } from '../utils/api';

const STAGES = [
  { id: 1, label: 'EVIDENCE UPLOAD', logs: ['> Establishing secure pipeline...'] },
  { id: 2, label: 'PIPELINE INITIALIZATION', logs: ['> Loading Xception CNN weights... OK'] },
  { id: 3, label: 'FEATURE EXTRACTION', logs: ['> Image tensor preprocessing [224×224]... OK'] },
  { id: 4, label: 'CNN DEEPFAKE DETECTION', logs: ['> Running forward pass... OK'] },
  { id: 5, label: 'TRANSFORMER SEMANTIC SCAN', logs: ['> Loading ORGANIKA transformer pipeline... OK', '> Tokenizing image patches... OK'] },
  { id: 6, label: 'FUSION ENGINE CALIBRATION', logs: ['> Fusion engine: 0.60 × CNN + 0.40 × ORGANIKA'] },
  { id: 7, label: 'TRUST INDEX COMPUTATION', logs: ['> Trust Index computed...'] },
  { id: 8, label: 'INTELLIGENCE REPORT SYNTHESIS', logs: ['> Generating intelligence report...', '> Report synthesis complete.'] },
];

export function useVerification() {
  const [phase, setPhase] = useState('idle');
  const [currentStage, setCurrentStage] = useState(0);
  const [logs, setLogs] = useState([]);
  const [result, setResult] = useState(null);
  const [batchResult, setBatchResult] = useState(null);
  const [error, setError] = useState(null);

  const runStageAnimation = useCallback((onComplete) => {
    setPhase('analyzing');
    setCurrentStage(0);
    setLogs([]);
    let stageIndex = 0;

    const advance = () => {
      if (stageIndex >= STAGES.length) {
        onComplete?.();
        return;
      }
      const stage = STAGES[stageIndex];
      setCurrentStage(stageIndex + 1);
      stage.logs.forEach((log, i) => {
        setTimeout(() => {
          setLogs((prev) => [...prev, log]);
        }, i * 200);
      });
      stageIndex += 1;
      setTimeout(advance, 800);
    };

    setTimeout(advance, 300);
  }, []);

  const verifySingle = useCallback(async (file) => {
    setError(null);
    setResult(null);
    setBatchResult(null);

    return new Promise((resolve, reject) => {
      runStageAnimation(async () => {
        try {
          const formData = new FormData();
          formData.append('image', file);
          const res = await verifyAPI.single(formData);
          const data = res.data;
          setLogs((prev) => [
            ...prev,
            `> CNN confidence: ${(data.cnn_confidence / 100).toFixed(4)}`,
            `> Semantic consistency score: ${(data.organika_ai_score / 100).toFixed(4)}`,
            `> Final fused score: ${(data.fused_ai_score / 100).toFixed(4)}`,
            `> Trust Index computed: ${data.trust_score} / 100`,
            `> Threat classification: ${data.threat_level}`,
          ]);
          setResult(data);
          setPhase('complete');
          resolve(data);
        } catch (err) {
          setError(err.response?.data?.error || 'Analysis failed');
          setPhase('idle');
          reject(err);
        }
      });
    });
  }, [runStageAnimation]);

  const verifyBatch = useCallback(async (files) => {
    setError(null);
    setResult(null);
    setBatchResult(null);

    return new Promise((resolve, reject) => {
      runStageAnimation(async () => {
        try {
          const formData = new FormData();
          files.forEach((f) => formData.append('images', f));
          const res = await verifyAPI.batch(formData);
          setBatchResult(res.data);
          setPhase('batch_complete');
          resolve(res.data);
        } catch (err) {
          setError(err.response?.data?.error || 'Batch analysis failed');
          setPhase('idle');
          reject(err);
        }
      });
    });
  }, [runStageAnimation]);

  const reset = useCallback(() => {
    setPhase('idle');
    setCurrentStage(0);
    setLogs([]);
    setResult(null);
    setBatchResult(null);
    setError(null);
  }, []);

  return {
    phase,
    currentStage,
    logs,
    result,
    batchResult,
    error,
    verifySingle,
    verifyBatch,
    reset,
    totalStages: STAGES.length,
    stages: STAGES,
  };
}
