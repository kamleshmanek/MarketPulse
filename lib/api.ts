// Mock API functions - replace with actual API calls to your news service

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  timeAgo: string;
  imageUrl?: string;
  url?: string;
}

// Mock data - replace with actual API call
export const fetchNews = async (): Promise<NewsItem[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return [
    {
      id: '1',
      title: 'Stock Market Hits All-Time High Amid Economic Recovery',
      summary: 'Major indices surge as economic indicators show strong recovery signals.',
      content: 'The stock market reached record highs today as investors responded to positive economic data showing strong recovery across multiple sectors. The S&P 500 gained 1.5%, while the Dow Jones Industrial Average rose 1.2%. Analysts attribute the rally to better-than-expected jobs data and strong corporate earnings reports from major tech companies.',
      source: 'Financial Times',
      timeAgo: '2h ago',
      imageUrl: 'https://source.unsplash.com/random/800x450/?stock,market',
      url: 'https://example.com/news/1'
    },
    {
      id: '2',
      title: 'Tech Giants Announce Record Quarterly Earnings',
      summary: 'Leading technology companies report better-than-expected Q2 results.',
      content: 'Major technology companies have reported record-breaking quarterly earnings, exceeding analyst expectations. The strong performance was driven by increased demand for cloud services and digital advertising. Company executives remain optimistic about future growth prospects despite ongoing supply chain challenges.',
      source: 'TechCrunch',
      timeAgo: '5h ago',
      imageUrl: 'https://source.unsplash.com/random/800x450/?technology,earnings',
      url: 'https://example.com/news/2'
    },
    // Add more mock news items as needed
  ];
};

export const fetchNewsDetail = async (id: string): Promise<NewsItem | undefined> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const news = await fetchNews();
  return news.find(item => item.id === id);
};
