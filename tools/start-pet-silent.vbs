Set fso = CreateObject("Scripting.FileSystemObject")
ToolsDir = fso.GetParentFolderName(WScript.ScriptFullName)
RuntimeRoot = fso.GetParentFolderName(ToolsDir)
LaunchJs = fso.BuildPath(ToolsDir, "launch-pet.cjs")

Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = RuntimeRoot

NodeBin = WshShell.ExpandEnvironmentStrings("%ProgramFiles%\nodejs\node.exe")
NodeFile = fso.BuildPath(fso.BuildPath(RuntimeRoot, "data"), "node-bin.txt")
If fso.FileExists(NodeFile) Then
  Set reader = fso.OpenTextFile(NodeFile, 1, False, 0)
  SavedNode = Trim(reader.ReadAll)
  reader.Close
  If fso.FileExists(SavedNode) Then NodeBin = SavedNode
End If
If Not fso.FileExists(NodeBin) Then NodeBin = "node"

ExtraArgs = ""
For i = 0 To WScript.Arguments.Count - 1
  arg = Replace(WScript.Arguments(i), """", """""")
  ExtraArgs = ExtraArgs & " """ & arg & """"
Next

Cmd = """" & NodeBin & """ """ & LaunchJs & """" & ExtraArgs
WScript.Quit WshShell.Run(Cmd, 0, False)
