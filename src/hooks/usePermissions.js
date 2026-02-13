// hooks/usePermissions.js
export const usePermissions = () => {
  const designation = localStorage.getItem('designation');

  const permissions = {
    // Check if the user is an administrative role
    isAdmin: ['Head Teacher', 'Academic Dean', 'Deputy Head'].includes(designation),
    
    // Check for specific roles
    isFinance: designation === 'Finance',
    isParent: designation === 'Parent',
    isTeacher: ['Class Teacher', 'Subject Teacher'].includes(designation),
    
    // The raw designation if you need it for something else
    designation
  };

  return permissions;
};