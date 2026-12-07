const API = 'https://ce.judge0.com'
const CPP_LANGUAGE_ID = 54 // GCC C++17

export async function compileCpp(sourceCode) {
  const response = await fetch(
    `${API}/submissions?base64_encoded=false&wait=false`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: CPP_LANGUAGE_ID
      })
    }
  )

  if (!response.ok) {
    throw new Error(`Compiler service returned HTTP ${response.status}`)
  }

  const submission = await response.json()

  if (!submission.token) {
    throw new Error(submission.error || 'Could not create compiler submission.')
  }

  // Poll until Judge0 finishes processing.
  for (let attempt = 0; attempt < 30; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const resultResponse = await fetch(
      `${API}/submissions/${submission.token}?base64_encoded=false&fields=stdout,stderr,compile_output,message,status`
    )

    if (!resultResponse.ok) {
      throw new Error(`Could not retrieve compiler result: HTTP ${resultResponse.status}`)
    }

    const result = await resultResponse.json()
    const statusId = result.status?.id

    if (statusId === 1 || statusId === 2) {
      continue
    }

    const output = [
      result.compile_output,
      result.stdout,
      result.stderr,
      result.message
    ].filter(Boolean).join('\n')

    return {
      ok: statusId === 3,
      status: result.status?.description || 'Unknown',
      output: output || 'Program finished without output.'
    }
  }

  throw new Error('Compilation timed out. Please try again.')
}
