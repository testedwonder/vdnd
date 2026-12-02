export interface ActionEconomy {
  action: number;
  bonusAction: number;
  movementRemaining: number;
  reactions: number;
}

export type ConditionType =
  | 'prone'
  | 'frightened'
  | 'stunned'
  | 'concentration'
  | 'grappled'
  | 'restrained'
  | 'charmed'
  | 'blinded'
  | 'deafened'
  | 'incapacitated'
  | 'paralyzed'
  | 'poisoned'
  | 'sleeping'
  | 'unconscious'
  | 'invisible';

export interface ActiveEffect {
  condition: ConditionType;
  source: string;
  roundsRemaining?: number;
}

export interface CombatState {
  initiative: string[];
  currentTurnIndex: number;
  party: string[];
  enemies: string[];
  round: number;
  activeEffects: Record<string, ActiveEffect[]>;
}