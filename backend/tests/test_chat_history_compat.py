"""Existing history and newer conversation layouts both remain readable."""
import unittest
from types import SimpleNamespace
from unittest import mock
from postgrest.exceptions import APIError
from backend import chat_history


class Builder:
    def __init__(self, table, calls): self.table, self.calls, self.payload = table, calls, None
    def select(self, *args): self.calls.append((self.table, 'select', args)); return self
    def eq(self, *args): return self
    def order(self, *args, **kwargs): return self
    def limit(self, *args): return self
    def insert(self, payload): self.payload = payload; self.calls.append((self.table, 'insert', payload)); return self
    def execute(self):
        if self.table == 'chat_turns' and any(c[0] == 'chat_turns' and c[1] == 'select' and 'student_message' in str(c[2]) for c in self.calls[-1:]):
            raise APIError({'message': 'missing column', 'code': '42703'})
        if self.table == 'chat_turns' and self.payload and 'student_message' in self.payload:
            raise APIError({'message': 'missing column', 'code': '42703'})
        if self.table == 'chat_conversations': return SimpleNamespace(data=[{'id': 'conversation-a'}])
        if self.payload: return SimpleNamespace(data=[self.payload])
        return SimpleNamespace(data=[{'message': 'old message', 'reply': 'old reply', 'created_at': '2026-12-03'}])


class ChatHistoryCompatibilityTest(unittest.TestCase):
    def test_new_layout_preserves_history_and_saves_to_existing_conversation(self):
        calls = []
        client = SimpleNamespace(table=lambda name: Builder(name, calls))
        rows = chat_history.load_chat_turns(client)
        self.assertEqual(rows[0]['student_message'], 'old message')
        chat_history.save_chat_turn(client, 'student-a', 'new message', 'new reply')
        inserts = [item for item in calls if item[1] == 'insert']
        self.assertEqual(inserts[-1][2]['conversation_id'], 'conversation-a')
        self.assertEqual(inserts[-1][2]['message'], 'new message')


if __name__ == '__main__': unittest.main()
