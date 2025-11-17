import axios from 'axios';
import Post from '../models/Post.js';

export async function fetchAndInsertBatch(thirdPartyUrl, batchSize=50){
  // Get the highest externalId we have
  const last = await Post.findOne({ externalId: { $ne: null } }).sort({ externalId: -1 }).lean();
  const lastExternal = last?.externalId ?? 0;
  // Fetch from third party
  const res = await axios.get(thirdPartyUrl);
  const data = Array.isArray(res.data) ? res.data : [];
  // Filter new items with external id > lastExternal
  const newItems = data.filter(d => typeof d.id === 'number' && d.id > lastExternal);
  if(newItems.length === 0) return { inserted: 0 };
  // Insert in batches of `batchSize`
  let inserted = 0;
  for(let i=0;i<newItems.length;i+=batchSize){
    const batch = newItems.slice(i,i+batchSize).map(item => ({
      title: item.title || item.name || 'No title',
      body: item.body || item.content || '',
      externalId: item.id
    }));
    const resIns = await Post.insertMany(batch, { ordered: false });
    inserted += resIns.length;
  }
  return { inserted };
}
