export interface GuideLabeledItem {
  label: string;
  text: string;
}

export interface GuideShiftStep {
  duration: string;
  text: string;
}

export interface GuideTimelineItem {
  weeks: string;
  text: string;
}

export interface TrainingGuideData {
  header: {
    title: string;
    pillars: string[];
    goal: string;
  };
  sections: {
    whenToStart: {
      id: string;
      number: string;
      title: string;
      paragraphs: string[];
      note: GuideLabeledItem;
    };
    startEarlier: {
      id: string;
      number: string;
      title: string;
      paragraphs: string[];
    };
    knowledgeCheckpoint: {
      id: string;
      number: string;
      title: string;
      intro: string;
      items: GuideLabeledItem[];
      interactionRoutine: {
        title: string;
        intro: string;
        examples: GuideLabeledItem;
        closingNote: string;
      };
    };
    howToTrain: {
      id: string;
      number: string;
      title: string;
      paragraphs: string[];
      learningCycle: GuideLabeledItem;
      goldenRule: GuideLabeledItem;
    };
    trainingRoutine: {
      id: string;
      number: string;
      title: string;
      intro: string;
      fourHourShift: {
        title: string;
        steps: GuideShiftStep[];
      };
      eightWeekTimeline: {
        title: string;
        items: GuideTimelineItem[];
      };
    };
    tipsAndProgress: {
      id: string;
      number: string;
      title: string;
      paragraphs: string[];
      learningSequence: GuideLabeledItem;
      notebookAndSelfCheck: {
        title: string;
        paragraphs: string[];
      };
      safetyRules: {
        title: string;
        text: string;
        motto: string;
      };
    };
  };
}
