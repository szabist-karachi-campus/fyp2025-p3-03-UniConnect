// Simple IBCC Equivalency Calculator
// Based on official IBCC conversion formula

const gradeValues = {
  'A': 85,
  'B': 75,
  'C': 65,
  'D': 55,
  'E': 45
};

// Parse grade input like "3A, 2B, 1C" or "3A 2B 1C"
export const parseGrades = (input) => {
  if (!input) return [];
  
  const grades = [];
  // Remove extra spaces and split by comma or space
  const parts = input.replace(/\s+/g, ' ').trim().split(/[,\s]+/);
  
  for (const part of parts) {
    // Match patterns like "3A", "2B", "1C"
    const match = part.match(/^(\d+)([A-E])$/i);
    if (match) {
      const count = parseInt(match[1]);
      const grade = match[2].toUpperCase();
      
      if (gradeValues[grade] && count > 0 && count <= 20) {
        grades.push({ count, grade, value: gradeValues[grade] });
      }
    }
  }
  
  return grades;
};

// Calculate IBCC equivalency percentage
export const calculateIBCCEquivalency = (input) => {
  const grades = parseGrades(input);
  
  if (grades.length === 0) return null;
  
  let totalMarks = 0;
  let totalSubjects = 0;
  
  for (const { count, value } of grades) {
    totalMarks += count * value;
    totalSubjects += count;
  }
  
  if (totalSubjects === 0) return null;
  
  const percentage = totalMarks / totalSubjects;
  return Math.round(percentage * 10) / 10; // Round to 1 decimal place
};

// Validate grade input format
export const validateGradeInput = (input) => {
  if (!input) return { isValid: true, message: "" };
  
  const grades = parseGrades(input);
  
  if (grades.length === 0) {
    return {
      isValid: false,
      message: "Invalid format. Use: 3A, 2B, 1C (number + grade)"
    };
  }
  
  const totalSubjects = grades.reduce((sum, { count }) => sum + count, 0);
  
  return {
    isValid: true,
    message: `${totalSubjects} subjects detected`,
    grades,
    totalSubjects
  };
};
