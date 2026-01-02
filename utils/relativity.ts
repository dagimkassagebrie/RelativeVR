/**
 * Special Relativity Calculations
 * 
 * All functions use natural units where c = 1
 * v is in [0, 1) as a fraction of c
 */

/**
 * Calculate the Lorentz factor (gamma)
 * @param v Velocity as a fraction of c [0, 1)
 * @returns Gamma factor
 */
export function getGamma(v: number): number {
  if (v >= 1) {
    throw new Error("Velocity must be less than c");
  }
  if (v < 0) {
    throw new Error("Velocity must be non-negative");
  }
  return 1 / Math.sqrt(1 - v * v);
}

/**
 * Calculate relativistic aberration angle
 * Transforms angles from rest frame to moving frame
 * @param thetaRest Angle in rest frame (0 = forward, π = backward)
 * @param v Velocity as a fraction of c
 * @returns Aberrated angle in moving frame
 */
export function aberrationAngle(thetaRest: number, v: number): number {
  const beta = v;
  const cosTheta = Math.cos(thetaRest);
  const sinTheta = Math.sin(thetaRest);
  
  // Standard relativistic aberration formula
  // cos(theta') = (cos(theta) + beta) / (1 + beta * cos(theta))
  const cosThetaPrime = (cosTheta + beta) / (1 + beta * cosTheta);
  
  // Clamp to valid range for acos
  const clamped = Math.max(-1, Math.min(1, cosThetaPrime));
  return Math.acos(clamped);
}

/**
 * Calculate Doppler shift factor
 * Determines how much light is blueshifted/redshifted
 * @param thetaPrime Angle in moving frame (0 = forward)
 * @param v Velocity as a fraction of c
 * @returns Doppler factor (>1 = blueshift, <1 = redshift)
 */
export function dopplerFactor(thetaPrime: number, v: number): number {
  const beta = v;
  const gamma = getGamma(v);
  const cosThetaPrime = Math.cos(thetaPrime);
  
  // Relativistic Doppler effect
  // f' = f * sqrt((1 - beta) / (1 + beta)) / (gamma * (1 - beta * cos(theta')))
  const sqrtTerm = Math.sqrt((1 - beta) / (1 + beta));
  const denominator = gamma * (1 - beta * cosThetaPrime);
  
  return sqrtTerm / denominator;
}

/**
 * Calculate length contraction factor
 * @param v Velocity as a fraction of c
 * @returns Contraction factor (length in moving frame / rest length)
 */
export function lengthContraction(v: number): number {
  return 1 / getGamma(v);
}

/**
 * Convert Doppler factor to color shift
 * @param dopplerFactor Doppler factor from dopplerFactor()
 * @returns Hue shift in degrees (positive = blue, negative = red)
 */
export function dopplerToHueShift(dopplerFactor: number): number {
  // Map Doppler factor to HSV hue shift
  // Factor > 1 = blueshift (toward blue/UV)
  // Factor < 1 = redshift (toward red/IR)
  const logFactor = Math.log(dopplerFactor);
  // Scale: factor of 2 = ~60° blue shift, factor of 0.5 = ~60° red shift
  return logFactor * 30;
}

/**
 * Convert Doppler factor to brightness/intensity
 * @param dopplerFactor Doppler factor
 * @returns Brightness multiplier
 */
export function dopplerToBrightness(dopplerFactor: number): number {
  // Intensity scales with frequency^4 for blackbody radiation
  // But for stars, we'll use a simpler power law
  return Math.pow(dopplerFactor, 2.5);
}

/**
 * Calculate Terrell rotation angle
 * Objects appear rotated due to finite speed of light
 * @param thetaRest Angle in rest frame
 * @param v Velocity as a fraction of c
 * @returns Apparent rotation angle
 */
export function terrellRotation(thetaRest: number, v: number): number {
  const beta = v;
  const gamma = getGamma(v);
  const sinTheta = Math.sin(thetaRest);
  
  // Simplified Terrell rotation
  // Full calculation requires considering light travel time
  const rotationFactor = beta * gamma * sinTheta;
  return Math.atan(rotationFactor);
}

/**
 * Transform 3D position from rest frame to moving frame
 * @param x Rest frame x coordinate
 * @param y Rest frame y coordinate  
 * @param z Rest frame z coordinate (direction of motion)
 * @param v Velocity as a fraction of c
 * @returns Transformed position [x', y', z']
 */
export function transformPosition(
  x: number,
  y: number,
  z: number,
  v: number
): [number, number, number] {
  const gamma = getGamma(v);
  
  // Lorentz transformation (assuming motion in +z direction)
  const t = 0; // Assume simultaneous in rest frame
  const zPrime = gamma * (z - v * t);
  const xPrime = x;
  const yPrime = y;
  
  return [xPrime, yPrime, zPrime];
}

/**
 * Calculate proper time elapsed
 * @param coordinateTime Coordinate time in rest frame
 * @param v Velocity as a fraction of c
 * @returns Proper time elapsed
 */
export function properTime(coordinateTime: number, v: number): number {
  return coordinateTime / getGamma(v);
}

