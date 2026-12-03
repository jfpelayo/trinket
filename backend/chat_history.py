"""Read and save history without replacing either existing chat_turns layout."""
from uuid import uuid4

from postgrest.exceptions import APIError


def _old_layout_missing(exc):
    return getattr(exc, 'code', None) == '42703'


def load_chat_turns(client):
    try:
        rows = (client.table('chat_turns')
            .select('student_message, assistant_reply, created_at')
            .order('created_at', desc=True).order('id', desc=True)
            .limit(10).execute().data)
        return list(reversed(rows or []))
    except APIError as exc:
        if not _old_layout_missing(exc):
            raise
    rows = (client.table('chat_turns')
        .select('message, reply, created_at')
        .order('created_at', desc=True).order('id', desc=True)
        .limit(10).execute().data)
    return [{'student_message': row['message'], 'assistant_reply': row['reply'],
             'created_at': row['created_at']} for row in reversed(rows or [])]


def save_chat_turn(client, user_id, student_message, assistant_reply):
    try:
        return client.table('chat_turns').insert({
            'user_id': user_id, 'student_message': student_message,
            'assistant_reply': assistant_reply}).execute()
    except APIError as exc:
        if not _old_layout_missing(exc):
            raise
    # Hosted projects that already applied the newer conversation layout keep
    # their existing history. Reuse the latest conversation for this student.
    rows = (client.table('chat_conversations').select('id')
        .eq('user_id', user_id).order('created_at', desc=True)
        .limit(1).execute().data)
    if rows:
        conversation_id = rows[0]['id']
    else:
        created = client.table('chat_conversations').insert({'title': 'Study chat'}).execute().data
        conversation_id = created[0]['id']
    return client.table('chat_turns').insert({
        'conversation_id': conversation_id, 'request_id': uuid4().hex,
        'message': student_message, 'reply': assistant_reply}).execute()
