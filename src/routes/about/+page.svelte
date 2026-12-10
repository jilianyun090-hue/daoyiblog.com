<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { buildOrganizationSchema } from '$lib/seo/schema';
</script>

<SeoHead
  title="关于 NEXUS GUIDE V4.1 编辑团队与架构原则"
  description="介绍 NEXUS GUIDE V4.1 的组织分工、技术中立原则、数据溯源标准及合规边界。"
  canonicalPath="/about/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '关于我们', path: '/about/' }
  ]}
  schemas={[buildOrganizationSchema()]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '关于我们', path: '/about/' }
    ]}
  />

  <article class="nx-prose">
    <p class="nx-eyebrow">ABOUT // EDITORIAL TEAM</p>
    <h1 class="nx-h1">关于 NEXUS GUIDE V4.1</h1>

    <p>
      NEXUS GUIDE V4.1 是由独立网络工程编辑组维护的中文代理基础设施导览、客户端安全指南与全球数字资源索引平台。
      项目采用「先核查证据、后开放推荐」的工程流程，构建了包含数据校验层、跨项目语义去重层与静态可访问网页层的全链路架构。
    </p>

    <h2>核心编辑原则</h2>
    <ul>
      <li><strong>事实与观点分离：</strong> 所有来自用户底稿或第三方公开列表的宣传参数，均清晰标明来源与未核验状态。</li>
      <li><strong>反对伪测评与门页：</strong> 189 个常见问题全部聚合并入有效主题页；无实测数据绝不虚构速度对比柱状图。</li>
      <li><strong>合法合规边界：</strong> 遵守当地法律法规与各海外平台服务条款，不提供盗版软件、恶意破解或隐私泄露信息。</li>
    </ul>
  </article>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  article h2 {
    margin-top: 2rem;
  }
</style>
