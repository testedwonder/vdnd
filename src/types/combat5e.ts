export type ActionEconomy = {
  action: number;
  bonusAction: number;
  movementRemaining: number;
  reactions: number;
};

export type CombatState = {
  initiative: number[];
  currentTurnIndex: number;
  party: string[];
  enemies: string[];
  round: number;
  activeEffects: Record<string, any>;
};
