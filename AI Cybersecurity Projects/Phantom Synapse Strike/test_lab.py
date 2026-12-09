import unittest
import lab
class LabTests(unittest.TestCase):
    def test_scope(self): self.assertIn('error', lab.review('unknown'))
    def test_fixture(self): self.assertEqual(len(lab.review('demo-linux')['findings']), 2)
    def test_report(self): self.assertEqual(lab.report('demo-linux')['severity_counts'], {'high': 1, 'medium': 1})
    def test_environment(self): self.assertIn('metasploit_executable_present', lab.environment())
    def test_audit(self):
        lab.review('unknown'); self.assertEqual(lab.AUDIT[-1]['result'], 'scope denied')
