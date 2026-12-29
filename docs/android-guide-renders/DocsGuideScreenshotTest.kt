package dev.ipf.whitenoise.android.ui.screenshot

import android.content.Context
import androidx.activity.ComponentActivity
import androidx.compose.foundation.text.input.TextFieldState
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Text
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.test.junit4.v2.createAndroidComposeRule
import androidx.compose.ui.test.onRoot
import androidx.test.core.app.ApplicationProvider
import com.github.takahirom.roborazzi.captureRoboImage
import dev.ipf.marmotkit.ChatConversationKindFfi
import dev.ipf.marmotkit.ChatListRowFfi
import dev.ipf.marmotkit.MarmotInterface
import dev.ipf.marmotkit.PresentationTextFfi
import dev.ipf.marmotkit.PresentedChatRowFfi
import dev.ipf.marmotkit.SelectedChatPreviewFfi
import dev.ipf.whitenoise.android.R
import dev.ipf.whitenoise.android.state.AppMarmotRuntime
import dev.ipf.whitenoise.android.state.ChatListLiveSubscriptions
import dev.ipf.whitenoise.android.state.ChatsController
import dev.ipf.whitenoise.android.state.DraftStore
import dev.ipf.whitenoise.android.state.StateRecords
import dev.ipf.whitenoise.android.state.WhiteNoiseAppState
import dev.ipf.whitenoise.android.state.chatRow
import dev.ipf.whitenoise.android.state.noChatRowActions
import dev.ipf.whitenoise.android.state.presentedRow
import dev.ipf.whitenoise.android.ui.chats.ChatsScreen
import dev.ipf.whitenoise.android.ui.common.ExplanationHost
import dev.ipf.whitenoise.android.ui.onboarding.SignUpContent
import dev.ipf.whitenoise.android.ui.onboarding.SignUpStage
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.cancel
import kotlinx.coroutines.test.StandardTestDispatcher
import kotlinx.coroutines.test.TestScope
import org.json.JSONArray
import org.json.JSONObject
import org.junit.After
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.robolectric.annotation.Config
import org.robolectric.shadows.ShadowLooper
import java.lang.reflect.Proxy
import java.util.TimeZone
import java.util.concurrent.TimeUnit

/** Guide illustrations: the production Chats and Sign up screens with fictional chats in each app language. */
@OptIn(ExperimentalCoroutinesApi::class)
class DocsGuideScreenshotTest : ShotsRobolectricTest() {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()
    private val scope = TestScope()
    private var controller: ChatsController? = null
    private val zone = TimeZone.getDefault()

    /** Mid-afternoon in the rendered zone, so every fictional chat happened earlier the same day. */
    @Before fun afternoon() {
        val utcHour = ((System.currentTimeMillis() / 3_600_000L) % 24).toInt()
        val offset = (15 - utcHour).let { if (it < -12) it + 24 else it }
        TimeZone.setDefault(TimeZone.getTimeZone("GMT%+03d:00".format(offset)))
    }

    @After fun close() {
        rule.runOnIdle { controller?.onCleared() }
        scope.cancel()
        TimeZone.setDefault(zone)
    }

    @Config(qualifiers = "en-rUS-w360dp-h780dp-xxhdpi") @Test fun chatsEn() = chats("en")
    @Config(qualifiers = "de-w360dp-h780dp-xxhdpi") @Test fun chatsDe() = chats("de")
    @Config(qualifiers = "es-w360dp-h780dp-xxhdpi") @Test fun chatsEs() = chats("es")
    @Config(qualifiers = "fr-w360dp-h780dp-xxhdpi") @Test fun chatsFr() = chats("fr")
    @Config(qualifiers = "it-w360dp-h780dp-xxhdpi") @Test fun chatsIt() = chats("it")
    @Config(qualifiers = "pt-w360dp-h780dp-xxhdpi") @Test fun chatsPt() = chats("pt")
    @Config(qualifiers = "ru-w360dp-h780dp-xxhdpi") @Test fun chatsRu() = chats("ru")
    @Config(qualifiers = "tr-w360dp-h780dp-xxhdpi") @Test fun chatsTr() = chats("tr")
    @Config(qualifiers = "zh-w360dp-h780dp-xxhdpi") @Test fun chatsZh() = chats("zh")
    @Config(qualifiers = "b+zh+Hant-w360dp-h780dp-xxhdpi") @Test fun chatsZhHant() = chats("zh-hant")

    @Config(qualifiers = "en-rUS-w360dp-h780dp-xxhdpi") @Test fun signUpEn() = signUp("en")
    @Config(qualifiers = "de-w360dp-h780dp-xxhdpi") @Test fun signUpDe() = signUp("de")
    @Config(qualifiers = "es-w360dp-h780dp-xxhdpi") @Test fun signUpEs() = signUp("es")
    @Config(qualifiers = "fr-w360dp-h780dp-xxhdpi") @Test fun signUpFr() = signUp("fr")
    @Config(qualifiers = "it-w360dp-h780dp-xxhdpi") @Test fun signUpIt() = signUp("it")
    @Config(qualifiers = "pt-w360dp-h780dp-xxhdpi") @Test fun signUpPt() = signUp("pt")
    @Config(qualifiers = "ru-w360dp-h780dp-xxhdpi") @Test fun signUpRu() = signUp("ru")
    @Config(qualifiers = "tr-w360dp-h780dp-xxhdpi") @Test fun signUpTr() = signUp("tr")
    @Config(qualifiers = "zh-w360dp-h780dp-xxhdpi") @Test fun signUpZh() = signUp("zh")
    @Config(qualifiers = "b+zh+Hant-w360dp-h780dp-xxhdpi") @Test fun signUpZhHant() = signUp("zh-hant")

    private fun signUp(locale: String) {
        rule.setContent {
            ShotsTheme(darkTheme = false) {
                ExplanationHost {
                    SignUpContent(
                        TextFieldState(NAME),
                        TextFieldState(""),
                        null,
                        SignUpStage.Editing,
                        editable = true,
                        preparingPhoto = false,
                        offline = false,
                        onSuggestName = {},
                        onSubmit = {},
                        onContinueWithoutProfile = {},
                        onBack = {},
                        photoControls = {
                            FilledTonalButton(onClick = {}) { Text(stringResource(R.string.add_photo)) }
                        },
                    )
                }
            }
        }
        settle()
        rule.onRoot().captureRoboImage("src/test/snapshots/docs_guide_signup_$locale.png")
    }

    private fun chats(locale: String) {
        val now = System.currentTimeMillis() / 1000
        val rows = linkedMapOf<String, ChatListRowFfi>()
        val source = JSONObject(javaClass.getResource("/docs-guide-chats.json")!!.readText()).getJSONArray(locale)
        source.objects().forEachIndexed { index, chat ->
            val id = "%032x".format(0xf000 + index * 7)
            val at = (now - AGES_MINUTES[index] * 60L).toULong()
            val group = chat.has("sender")
            rows[id] =
                chatRow(id).copy(
                    title = chat.getString("title"),
                    groupName = if (group) chat.getString("title") else "",
                    activitySortAt = at,
                    conversationKind = if (group) ChatConversationKindFfi.GROUP else ChatConversationKindFfi.DIRECT,
                    unreadCount = chat.optInt("unread").toULong(),
                    hasUnread = chat.optInt("unread") > 0,
                    lastMessage =
                        StateRecords.chatListPreview(
                            messageIdHex = "%064x".format(index + 1),
                            sender = "%064x".format(0xa0 + index),
                            senderDisplayName = chat.optString("sender").ifEmpty { chat.getString("title") },
                            plaintext = chat.getString("text"),
                            timelineAt = at,
                        ),
                )
        }
        val context = ApplicationProvider.getApplicationContext<Context>()
        val state =
            WhiteNoiseAppState(
                context = context,
                draftStore = DraftStore.forContext(context),
                accountIdHexResolver = { ACCOUNT_ID },
                accounts = listOf(ShotsFixtures.account(NAME, ACCOUNT_ID)),
                activeAccountRef = NAME,
                initialMarmotRuntime = AppMarmotRuntime("docs-guide", native(rows)),
                marmotIoDispatcher = StandardTestDispatcher(scope.testScheduler),
            )
        state.network.connectivitySignalOwner.update(
            hasValidatedInternet = true,
            hasActiveNetwork = true,
            hasPhysicalInternetNetwork = true,
        )
        state.liveSubscriptionOverrides.chatList =
            ChatListLiveSubscriptions(
                openChatListWindow = { _, _ -> error("unused window") },
                openChats = { _, _ -> error("unused groups") },
                presentedChatList = { _, _ -> rows.values.map(::presented) },
                presentedRowByGroup = { _, id -> rows[id.lowercase()]?.let(::presented) },
            )
        val chats = ChatsController(state, NAME, memberSnapshotLoader = { _, _ -> emptyList() })
        controller = chats
        chats.setChatListVisible(false)
        chats.selectedPresentationsByGroup = rows.mapValues { presented(it.value).presentation }
        rows.values.forEach(chats::applyChatListRow)
        chats.setChatListVisible(true)
        rule.setContent {
            ShotsTheme(darkTheme = false) { ChatsScreen(state, chats, {}, { _, _, _, _ -> }) }
        }
        settle()
        rule.onRoot().captureRoboImage("src/test/snapshots/docs_guide_chats_$locale.png")
    }

    private fun settle() =
        repeat(3) {
            scope.testScheduler.runCurrent()
            ShadowLooper.idleMainLooper(20, TimeUnit.MILLISECONDS)
            rule.waitForIdle()
        }

    private fun presented(value: ChatListRowFfi): PresentedChatRowFfi {
        val base = presentedRow(value.groupIdHex)
        return base.copy(
            row = value,
            preview = SelectedChatPreviewFfi.Message,
            presentation =
                base.presentation.copy(
                    title = PresentationTextFfi.Literal(value.title),
                    peerId =
                        value.lastMessage?.sender.takeIf {
                            value.conversationKind == ChatConversationKindFfi.DIRECT
                        },
                ),
            actions = noChatRowActions().copy(canPin = true, canMarkRead = true),
        )
    }

    private fun native(rows: Map<String, ChatListRowFfi>): MarmotInterface =
        Proxy.newProxyInstance(
            MarmotInterface::class.java.classLoader,
            arrayOf(MarmotInterface::class.java),
        ) { proxy, method, args ->
            when (method.name.substringBefore('-')) {
                "chatListRow" -> rows[(args!![1] as String).lowercase()]
                "listMedia" -> emptyList<Any>()
                "catchUpAccounts" -> Unit
                "toString" -> "DocsGuideNative"
                "hashCode" -> System.identityHashCode(proxy)
                "equals" -> proxy === args?.firstOrNull()
                else -> error("Unexpected native call: ${method.name}")
            }
        } as MarmotInterface

    private fun JSONArray.objects() = (0 until length()).map(::getJSONObject)
}

/** One name drawn at random from the app engine's two-word name generator lists. */
private const val NAME = "Scarlet Penguin"
private val ACCOUNT_ID = "c8".repeat(32)
private val AGES_MINUTES = listOf(3, 18, 47, 96, 171, 242, 305)
