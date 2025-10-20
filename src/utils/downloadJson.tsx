
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const downloadFormData = (data: any, filenamePrefix: string = 'form-data') => {
  try {
    const formData = {
      ...data,
      timestamp: new Date().toISOString(),
      submittedAt: new Date().toLocaleString('ru-RU')
    };

    const jsonString = JSON.stringify(formData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filenamePrefix}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Ошибка скачивания JSON:', error);
    return false;
  }
};