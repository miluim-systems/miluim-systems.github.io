// מצב כהה לפני שהדף מצויר (בלי הבהוב לבן). קובץ נפרד ולא סקריפט בתוך הדף — ה-CSP חוסם סקריפטים בתוך הדף.
try {
  if (localStorage.getItem('miluim.theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch (e) {}
