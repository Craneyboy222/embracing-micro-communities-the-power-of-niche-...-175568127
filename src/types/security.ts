export interface SecurityConfig {
  jwtSecret: string;
  encryptionSecret: string;
  saltRounds: number;
}