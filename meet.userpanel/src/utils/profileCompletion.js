export function getProfileCompletion(user) {
  if (!user) return 0;

  const checks = [
    Boolean(user?.PersonalDetails?.Name && user?.PersonalDetails?.Age && user?.PersonalDetails?.Gender),
    Boolean(user?.ContactDetails?.City && user?.ContactDetails?.State),
    Boolean(user?.ReligiousDetails?.Religion && user?.ReligiousDetails?.Caste),
    Boolean(user?.FamilyDetails?.FatherName || user?.FamilyDetails?.FamilyType),
    Boolean(user?.EducationDetails?.HighestEducation && user?.EducationDetails?.Occupation),
    Boolean(user?.PropertyDetails?.PropertyType),
    Boolean(user?.PartnerPrefrences?.AgeRange?.MinAge && user?.PartnerPrefrences?.AgeRange?.MaxAge),
    Boolean(user?.Upload?.ProfilePhoto?.length > 0),
    Boolean(user?.WebinarPreferences?.WebinarCategory),
  ];

  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
}
