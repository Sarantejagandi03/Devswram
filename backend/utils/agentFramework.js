let langGraphAvailable = false;

try {
  require.resolve('@langchain/langgraph');
  langGraphAvailable = true;
} catch (_error) {
  langGraphAvailable = false;
}

function getAgentFrameworkStatus() {
  return {
    preferred: 'LangGraph',
    installed: langGraphAvailable,
    mode: langGraphAvailable ? 'langgraph' : 'built-in-orchestrator',
  };
}

module.exports = {
  getAgentFrameworkStatus,
};
