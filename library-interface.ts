export interface ReadEraLibrary {
  docs: Doc[];
  colls: Coll[];
  words: Word[];
}

interface Word {
  uri: string;
  data: Data3;
  ctxs: Ctx[];
  forms: Form[];
}

interface Form {
  form_uri: string;
  form_key: string;
  form_title: string;
}

interface Ctx {
  ctx_title: string;
  ctx_position: string;
  ctx_uri: string;
  doc_uri: string;
}

interface Data3 {
  word_title: string;
  word_color: number;
  word_lang: string;
  word_insert_time: number;
  word_modified_time: number;
  group_id: number;
  word_key: string;
  word_uri: string;
  title_case: number;
  doc_uri: string;
}

interface Coll {
  uri: string;
  data: Data2;
  docs: string[];
}

interface Data2 {
  coll_title: string;
  coll_child: number;
  doc_active_count: number;
  coll_active_time: number;
  coll_modified_time: number;
}

interface Doc {
  uri: string;
  data: Data;
  aliases: string[];
  bookmarks: Bookmark[];
  citations: Citation[];
  reviews: any[];
  links: any[];
}

interface Citation {
  note_type: number;
  note_uri: string;
  note_body: string;
  note_data: string;
  note_index: number;
  note_page: number;
  note_mark: number;
  note_insert_time: number;
  note_modified_time: number;
  note_extra?: string;
}

interface Bookmark {
  note_type: number;
  note_uri: string;
  note_body: string;
  note_data: string;
  note_index: number;
  note_page: number;
  note_insert_time: number;
  note_modified_time: number;
}

interface Data {
  doc_md5: string;
  doc_sha1: string;
  doc_active: number;
  doc_format: string;
  doc_file_name_title: string;
  doc_modified_time: number;
  doc_file_size: number;
  file_modified_time: number;
  doc_colls_count: number;
  doc_embeded_thumb_version: number;
  doc_first_page_thumb_version: number;
  doc_metadata_version: number;
  doc_embedded_fonts_count: number;
  doc_vertical_layout: number;
  doc_delete_time: number;
  doc_last_read_time: number;
  doc_activity_time: number;
  doc_favorites_time: number;
  doc_have_read_time: number;
  doc_to_read_time: number;
  doc_position: string;
  doc_bookmarks: string;
  doc_search_tips?: string;
  doc_rating: number;
  meta_extra_version: number;
  doc_prefs?: string;
}
