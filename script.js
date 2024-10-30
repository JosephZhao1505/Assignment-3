function CalculateCosineLaw (SideA, SideB, AngleC){
    let cAngleRadians = cAngle * (Math.PI/180) 
    return Math.sqrt(Math.pow(SideA, 2) + Math.pow(SideB,2) - 2 * SideA * SideB * Math.cos(cAngleRadians))
}