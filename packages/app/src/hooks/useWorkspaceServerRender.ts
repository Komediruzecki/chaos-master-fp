/**
 * The export dialog's "Render on Server" action for the workspace.
 *
 * Returns a getter the dialog reads when it opens: undefined while the
 * account lacks the serverRendering feature flag, so the dialog hides the
 * button, and otherwise the action. The action pauses playback first, since
 * the server renders the frame on screen, then opens the Server Render dialog.
 */
import { createServerRenderDialog } from '@/components/ServerRenderDialog/ServerRenderDialog'
import { useAuth } from '@/contexts/AuthContext'
import type { FlameDescriptor, TimelineState } from '@/utils/timeline'

export function useWorkspaceServerRender(
  getFlameDescriptor: () => FlameDescriptor,
  timeline: TimelineState,
): () => (() => void) | undefined {
  const auth = useAuth()
  const { show } = createServerRenderDialog(getFlameDescriptor)
  return () =>
    auth.featureFlags().serverRendering
      ? () => {
          if (timeline.isPlaying()) timeline.pause()
          void show()
        }
      : undefined
}
