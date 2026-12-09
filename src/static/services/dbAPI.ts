import { supabase } from '@/boot/supabase';
import type { Post, Publication } from '../interfaces';

const BUCKET = 'visuels';

const fetch_pending_publications_data = async () => {
  const { data, error } = await supabase
    .from('publication')
    .select('created_at, id')
    .is('status', null);
  if (error) {
    console.error(error);
    throw new Error(error.message);
  } else {
    return data;
  }
};

const fetch_related_post = async (publication_id: number) => {
  const post_list: Post[] = [];
  const { data, error } = await supabase
    .from('post')
    .select('id, title, subtitle, content, visual_name, status')
    .eq('publication_id', publication_id);
  if (error) {
    console.error(error);
    throw new Error(error.message);
  } else {
    for (const item of data) {
      post_list.push({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        content: item.content,
        visual_name: item.visual_name,
        status: item.status,
      });
    }
    return post_list;
  }
};

const get_pending_publications = async () => {
  const publication_data = await fetch_pending_publications_data();
  const publication_list: Publication[] = [];
  if (publication_data) {
    for (const pub of publication_data) {
      const post_list = await fetch_related_post(Number(pub.id));
      if (post_list) {
        publication_list.push({
          id: pub.id,
          date: new Date(pub.created_at),
          posts: post_list,
        });
      }
    }
    return publication_list;
  } else {
    return [];
  }
};

const get_visual_signed_url = async (file_path: string) => {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(file_path, 120);

  if (error || !data?.signedUrl) {
    console.error(error);
    throw new Error("Impossible de charger l'image");
  }

  return data.signedUrl;
};

const verdict_on_post = async (post_id: number, verdict: boolean) => {
  const { error } = await supabase.from('post').update({ status: verdict }).eq('id', post_id);
  if (error) {
    console.error(error);
    throw new Error('Erreur lors de la mise à jour du Post');
  }
};

const post_on_linkedin = async (publication_id: number) => {
  const { error } = await supabase.functions.invoke('publish-on-linkedin', {
    body: { publication_id: String(publication_id) },
  });

  if (error) {
    console.error(error);
    throw new Error('Erreur lors du publication sur linkedin');
  }
};

export { get_pending_publications, get_visual_signed_url, verdict_on_post, post_on_linkedin };
