const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/supabase.client-47EdySFZ.js","assets/react-SIfiwpqq.js"])))=>i.map(i=>d[i]);
import{r as e}from"./react-SIfiwpqq.js";import{t}from"./preload-helper-TGpSC6KM.js";import{r as n,t as r}from"./user-profile-CbnMpCyW.js";var i=e({UserRepository:()=>o,getProfileOrganizationMembers:()=>a});function a(e,t){if(!e)return[];let n=[];for(let r of e.tenant_members??[]){let e=r.tenant_id??r.tenant?.id;if(!(t&&e&&e!==t))for(let t of r.organization_members??[])n.push(t.tenant_id||!e?t:{...t,tenant_id:e})}if(n.length>0)return n;let r=e.organization_members??[];return t?r.filter(e=>e.tenant_id===t):r}var o=class e{client;constructor(e){this.client=e}async getClient(){if(this.client)return this.client;let{supabase:e}=await t(async()=>{let{supabase:e}=await import(`./supabase.client-47EdySFZ.js`).then(e=>e.r);return{supabase:e}},__vite__mapDeps([0,1]));return e}async getUserProfileSingleSQL(e,t){let n=await this.getClient(),r=e;if(!r){let{data:e}=await n.auth.getUser();r=e?.user?.id}if(!r)return null;if(t?.preferFallback)return this.getUserProfileFallback(r,t);try{let e=n.schema(`pusat`),i={p_user_id:r};t?.tenantId&&(i.p_tenant_id=t.tenantId);let a=e.rpc(`get_user_profile_single_sql`,i);t?.signal&&(a=a.abortSignal(t.signal));let{data:o,error:s}=await a;return s?(console.warn(`pusat.get_user_profile_single_sql RPC call error, falling back to multi-table fetch:`,s.message),this.getUserProfileFallback(r,t)):o||null}catch(e){if(t?.signal?.aborted)throw e;return console.warn(`Exception in getUserProfileSingleSQL, attempting fallback:`,e),this.getUserProfileFallback(r,t)}}async GetUserProfileSingleSQL(e,t){return this.getUserProfileSingleSQL(e,t)}static async getUserProfileSingleSQL(t,n,r){return new e(t).getUserProfileSingleSQL(n,r)}static async GetUserProfileSingleSQL(t,n,r){return new e(t).getUserProfileSingleSQL(n,r)}async getUserProfileFallback(e,t){let i=(await this.getClient()).schema(`pusat`),a=i.from(`user_profile`).select(r).eq(`id`,e);t?.signal&&(a=a.abortSignal(t.signal));let{data:o,error:s}=await a.maybeSingle();if(s||!o)return null;let[c,l,u]=await Promise.all([i.from(`sys_model_has_roles`).select(`
          role_id,
          role:sys_roles!inner (
            id, tenant_id, name, description, owner_type, owner_id, scope_type, scope_id,
            created_at, updated_at, created_by_id, updated_by_id, deleted_at
          )
        `).in(`model_type`,[`auth.users`,`users`]).eq(`model_id`,e).is(`role.deleted_at`,null),i.from(`sys_model_has_permissions`).select(`
          permission:sys_permissions!inner (
            id, tenant_id, resource, action, owner_type, owner_id, scope_type, scope_id,
            created_at, updated_at, created_by_id, updated_by_id, deleted_at
          )
        `).in(`model_type`,[`auth.users`,`users`]).eq(`model_id`,e).is(`permission.deleted_at`,null),i.from(`tenant_users`).select(`
          id, tenant_id, user_id, status, invited_at, joined_at,
          created_at, updated_at, deleted_at, created_by_id, updated_by_id, deleted_by_id,
          tenant:tenants (
            id, slug, name, plan, status, settings,
            created_at, updated_at, deleted_at, created_by_id, updated_by_id, deleted_by_id
          )
        `).eq(`user_id`,e).is(`deleted_at`,null)]),d=(c.data??[]).map(e=>e.role).filter(e=>e!=null),f=d.map(e=>e.id),p=new Map;if(f.length>0){let{data:e}=await i.from(`sys_model_has_permissions`).select(`
          model_id,
          permission:sys_permissions!inner (
            id, tenant_id, resource, action, owner_type, owner_id, scope_type, scope_id,
            created_at, updated_at, created_by_id, updated_by_id, deleted_at
          )
        `).in(`model_type`,[`pusat.sys_roles`,`sys_roles`,`pablik.sys_roles`]).in(`model_id`,f).is(`permission.deleted_at`,null);for(let t of e??[])if(t.permission&&!t.permission.deleted_at){let e=p.get(t.model_id)??[];e.push(t.permission),p.set(t.model_id,e)}}let m=d.map(e=>({...e,permissions:p.get(e.id)??[]})),h=(l.data??[]).map(e=>e.permission).filter(e=>e!=null&&!e.deleted_at).map(e=>e),g=(u.data??[]).map(e=>({...e,tenant:e.tenant??null,roles:[],direct_permissions:[],organization_members:[]}));return{user:n(o),user_profile:o,user_roles:m,user_direct_permissions:h,tenant_members:g}}static buildSingleSQLQuery(e,t){let n=`iam_app${t?`__${t.replace(/-/g,`_`)}`:``}`;return`
      WITH user_data AS (
        SELECT * FROM auth.users WHERE id = '${e}'
      ),
      role_permissions AS (
        SELECT
          smhr.model_id as user_id,
          sr.id as role_id,
          sr.tenant_id,
          sr.name, sr.description, sr.owner_type, sr.owner_id, sr.scope_type, sr.scope_id,
          sr.created_at, sr.updated_at, sr.created_by_id, sr.updated_by_id,
          json_agg(
            json_build_object(
              'id', sp.id, 'tenant_id', sp.tenant_id, 'resource', sp.resource, 'action', sp.action,
              'owner_type', sp.owner_type, 'owner_id', sp.owner_id, 'scope_type', sp.scope_type, 'scope_id', sp.scope_id,
              'created_at', sp.created_at, 'updated_at', sp.updated_at,
              'created_by_id', sp.created_by_id, 'updated_by_id', sp.updated_by_id
            ) ORDER BY sp.created_at DESC
          ) FILTER (WHERE sp.id IS NOT NULL) as permissions
        FROM pusat.sys_roles sr
        JOIN pusat.sys_model_has_roles smhr ON smhr.role_id = sr.id
        LEFT JOIN pusat.sys_model_has_permissions smhp ON smhp.model_type IN ('pusat.sys_roles', 'sys_roles') AND smhp.model_id = sr.id 
        LEFT JOIN pusat.sys_permissions sp ON sp.id = smhp.permission_id AND sp.deleted_at IS NULL
        WHERE smhr.model_type = 'auth.users' AND smhr.model_id = '${e}' AND sr.deleted_at IS NULL
        GROUP BY sr.id, smhr.model_id
      ),
      user_roles_agg AS (
        SELECT
          user_id,
          json_agg(
            json_build_object(
              'id', role_id, 'tenant_id', tenant_id, 'name', name, 'description', description,
              'owner_type', owner_type, 'owner_id', owner_id, 'scope_type', scope_type, 'scope_id', scope_id,
              'created_at', created_at, 'updated_at', updated_at,
              'created_by_id', created_by_id, 'updated_by_id', updated_by_id,
              'permissions', permissions
            ) ORDER BY created_at DESC
          ) as roles
        FROM role_permissions
        GROUP BY user_id
      ),
      direct_permissions_agg AS (
        SELECT
          smhp.model_id as user_id,
          json_agg(
            json_build_object(
              'id', sp.id, 'tenant_id', sp.tenant_id, 'resource', sp.resource, 'action', sp.action,
              'owner_type', sp.owner_type, 'owner_id', sp.owner_id, 'scope_type', scope_type, 'scope_id', scope_id,
              'created_at', sp.created_at, 'updated_at', sp.updated_at,
              'created_by_id', sp.created_by_id, 'updated_by_id', sp.updated_by_id
            ) ORDER BY sp.created_at DESC
          ) as permissions
        FROM pusat.sys_permissions sp
        JOIN pusat.sys_model_has_permissions smhp ON smhp.permission_id = sp.id
        WHERE smhp.model_type = 'auth.users' AND smhp.model_id = '${e}' AND sp.deleted_at IS NULL
        GROUP BY smhp.model_id
      ),
      user_orgs_agg AS (
        SELECT
          uo.user_id,
          uo.tenant_id,
          json_agg(
            json_build_object(
              'id', uo.id, 'tenant_id', uo.tenant_id, 'user_id', uo.user_id, 'organization_id', uo.organization_id,
              'organization_position_id', uo.organization_position_id,
              'is_active', uo.is_active, 'started_at', uo.started_at, 'ended_at', uo.ended_at,
              'created_at', uo.created_at, 'updated_at', uo.updated_at,
              'created_by_id', uo.created_by_id, 'updated_by_id', uo.updated_by_id,
              'position', (
                SELECT json_build_object(
                  'id', op.id, 'tenant_id', op.tenant_id, 'organization_id', op.organization_id, 'organization_position_level_id', op.organization_position_level_id,
                  'code', op.code, 'name', op.name, 'description', op.description,
                  'is_active', op.is_active, 'min_salary', op.min_salary, 'max_salary', op.max_salary,
                  'max_incumbents', op.max_incumbents, 'qualifications', op.qualifications, 'responsibilities', op.responsibilities,
                  'created_at', op.created_at, 'updated_at', op.updated_at, 'created_by_id', op.created_by_id, 'updated_by_id', op.updated_by_id,
                  'position_level', (
                    SELECT json_build_object(
                      'id', opl.id, 'tenant_id', opl.tenant_id, 'organization_id', opl.organization_id, 'code', opl.code,
                      'name', opl.name, 'description', opl.description, 'level', opl.level,
                      'is_active', opl.is_active, 'created_at', opl.created_at, 'updated_at', opl.updated_at,
                      'created_by_id', opl.created_by_id, 'updated_by_id', opl.updated_by_id
                    ) FROM ${n}.organization_position_levels opl WHERE opl.id = op.organization_position_level_id
                  )
                ) FROM ${n}.organization_positions op WHERE op.id = uo.organization_position_id
              ),
              'organization', (
                SELECT json_build_object(
                  'id', o.id, 'tenant_id', o.tenant_id, 'parent_id', o.parent_id, 'level_id', o.level_id,
                  'code', o.code, 'name', o.name, 'email', o.email, 'phone', o.phone,
                  'is_active', o.is_active, 'created_at', o.created_at, 'updated_at', o.updated_at,
                  'created_by_id', o.created_by_id, 'updated_by_id', o.updated_by_id,
                  'tenant', (
                    SELECT json_build_object(
                      'id', t.id, 'organization_domain_id', t.organization_domain_id, 'slug', t.slug, 'name', t.name, 'plan', t.plan,
                      'status', t.status, 'settings', t.settings,
                      'created_at', t.created_at, 'updated_at', t.updated_at, 'deleted_at', t.deleted_at,
                      'created_by_id', t.created_by_id, 'updated_by_id', t.updated_by_id, 'deleted_by_id', t.deleted_by_id,
                      'organization_domain', (SELECT row_to_json(od) FROM pusat.organization_domains od WHERE od.id = t.organization_domain_id)
                    ) FROM pusat.tenants t WHERE t.id = o.tenant_id AND t.deleted_at IS NULL
                  ),
                  'level', (
                    SELECT json_build_object(
                      'id', ol.id, 'tenant_id', ol.tenant_id, 'code', ol.code,
                      'name', ol.name, 'description', ol.description, 
                      'level', 0, 
                      'created_at', ol.created_at, 'updated_at', ol.updated_at,
                      'created_by_id', ol.created_by_id, 'updated_by_id', ol.updated_by_id
                    ) FROM ${n}.organization_levels ol WHERE ol.id = o.level_id
                  )
                ) FROM ${n}.organizations o WHERE o.id = uo.organization_id
              ),
              'roles', COALESCE((
                SELECT json_agg(
                  json_build_object(
                    'id', sr.id, 'tenant_id', sr.tenant_id, 'name', sr.name, 'description', sr.description, 'owner_type', sr.owner_type, 'owner_id', sr.owner_id, 'scope_type', sr.scope_type, 'scope_id', sr.scope_id,
                    'created_at', sr.created_at, 'updated_at', sr.updated_at, 'created_by_id', sr.created_by_id, 'updated_by_id', sr.updated_by_id,
                    'permissions', (
                      SELECT json_agg(json_build_object(
                        'id', sp.id, 'tenant_id', sp.tenant_id, 'resource', sp.resource, 'action', sp.action, 'owner_type', sp.owner_type, 'owner_id', sp.owner_id, 'scope_type', sp.scope_type, 'scope_id', sp.scope_id,
                        'created_at', sp.created_at, 'updated_at', sp.updated_at, 'created_by_id', sp.created_by_id, 'updated_by_id', sp.updated_by_id
                      ) ORDER BY sp.created_at DESC) FILTER (WHERE sp.id IS NOT NULL)
                      FROM pusat.sys_permissions sp
                      JOIN pusat.sys_model_has_permissions smhp ON smhp.permission_id = sp.id
                      WHERE smhp.model_type IN ('pusat.sys_roles', 'sys_roles') AND smhp.model_id = sr.id AND sp.deleted_at IS NULL
                    )
                  ) ORDER BY sr.created_at DESC
                ) FILTER (WHERE sr.id IS NOT NULL)
                FROM pusat.sys_roles sr
                JOIN pusat.sys_model_has_roles smhr ON smhr.role_id = sr.id
                WHERE smhr.model_type IN ('${n}.organization_members', 'organization_members') AND smhr.model_id = uo.id AND sr.deleted_at IS NULL
              ), '[]'::json),
              'direct_permissions', COALESCE((
                SELECT json_agg(json_build_object(
                  'id', sp.id, 'tenant_id', sp.tenant_id, 'resource', sp.resource, 'action', sp.action, 'owner_type', sp.owner_type, 'owner_id', sp.owner_id, 'scope_type', sp.scope_type, 'scope_id', sp.scope_id,
                  'created_at', sp.created_at, 'updated_at', sp.updated_at, 'created_by_id', sp.created_by_id, 'updated_by_id', sp.updated_by_id
                ) ORDER BY sp.created_at DESC) FILTER (WHERE sp.id IS NOT NULL)
                FROM pusat.sys_permissions sp
                JOIN pusat.sys_model_has_permissions smhp ON smhp.permission_id = sp.id
                WHERE smhp.model_type IN ('${n}.organization_members', 'organization_members') AND smhp.model_id = uo.id AND sp.deleted_at IS NULL
              ), '[]'::json)
            ) ORDER BY uo.created_at DESC
          ) as orgs
        FROM ${n}.organization_members uo
        WHERE uo.user_id = '${e}' AND uo.deleted_at IS NULL
        GROUP BY uo.user_id, uo.tenant_id
      ),
      user_tenants_agg AS (
        SELECT
          tu.user_id,
          json_agg(
            json_build_object(
              'id', tu.id, 'tenant_id', tu.tenant_id, 'user_id', tu.user_id,
              'status', tu.status, 'invited_at', tu.invited_at, 'joined_at', tu.joined_at,
              'created_at', tu.created_at, 'updated_at', tu.updated_at, 'deleted_at', tu.deleted_at,
              'created_by_id', tu.created_by_id, 'updated_by_id', tu.updated_by_id, 'deleted_by_id', tu.deleted_by_id,
              'tenant', (
                SELECT json_build_object(
                  'id', t.id, 'organization_domain_id', t.organization_domain_id, 'slug', t.slug, 'name', t.name, 'plan', t.plan,
                  'status', t.status, 'settings', t.settings,
                  'created_at', t.created_at, 'updated_at', t.updated_at, 'deleted_at', t.deleted_at,
                  'created_by_id', t.created_by_id, 'updated_by_id', t.updated_by_id, 'deleted_by_id', t.deleted_by_id,
                  'organization_domain', (SELECT row_to_json(od) FROM pusat.organization_domains od WHERE od.id = t.organization_domain_id)
                ) FROM pusat.tenants t WHERE t.id = tu.tenant_id AND t.deleted_at IS NULL
              ),
              'roles', COALESCE((
                SELECT json_agg(
                  json_build_object(
                    'id', sr.id, 'tenant_id', sr.tenant_id, 'name', sr.name, 'description', sr.description, 'owner_type', sr.owner_type, 'owner_id', sr.owner_id, 'scope_type', sr.scope_type, 'scope_id', sr.scope_id,
                    'created_at', sr.created_at, 'updated_at', sr.updated_at, 'created_by_id', sr.created_by_id, 'updated_by_id', sr.updated_by_id,
                    'permissions', COALESCE((
                      SELECT json_agg(json_build_object(
                        'id', sp.id, 'tenant_id', sp.tenant_id, 'resource', sp.resource, 'action', sp.action, 'owner_type', sp.owner_type, 'owner_id', sp.owner_id, 'scope_type', sp.scope_type, 'scope_id', sp.scope_id,
                        'created_at', sp.created_at, 'updated_at', sp.updated_at, 'created_by_id', sp.created_by_id, 'updated_by_id', sp.updated_by_id
                      ) ORDER BY sp.created_at DESC) FILTER (WHERE sp.id IS NOT NULL)
                      FROM pusat.sys_permissions sp
                      JOIN pusat.sys_model_has_permissions smhp ON smhp.permission_id = sp.id
                      WHERE smhp.model_type IN ('pusat.sys_roles', 'sys_roles') AND smhp.model_id = sr.id AND sp.deleted_at IS NULL
                    ), '[]'::json)
                  ) ORDER BY sr.created_at DESC
                ) FILTER (WHERE sr.id IS NOT NULL)
                FROM pusat.sys_roles sr
                JOIN pusat.sys_model_has_roles smhr ON smhr.role_id = sr.id
                WHERE smhr.model_type IN ('pusat.tenant_users', 'tenant_users') AND smhr.model_id = tu.id AND sr.deleted_at IS NULL
              ), '[]'::json),
              'direct_permissions', COALESCE((
                SELECT json_agg(json_build_object(
                  'id', sp.id, 'tenant_id', sp.tenant_id, 'resource', sp.resource, 'action', sp.action, 'owner_type', sp.owner_type, 'owner_id', sp.owner_id, 'scope_type', sp.scope_type, 'scope_id', sp.scope_id,
                  'created_at', sp.created_at, 'updated_at', sp.updated_at, 'created_by_id', sp.created_by_id, 'updated_by_id', sp.updated_by_id
                ) ORDER BY sp.created_at DESC) FILTER (WHERE sp.id IS NOT NULL)
                FROM pusat.sys_permissions sp
                JOIN pusat.sys_model_has_permissions smhp ON smhp.permission_id = sp.id
                WHERE smhp.model_type IN ('pusat.tenant_users', 'tenant_users') AND smhp.model_id = tu.id AND sp.deleted_at IS NULL
              ), '[]'::json),
              'organization_members', COALESCE((
                SELECT uoa.orgs
                FROM user_orgs_agg uoa
                WHERE uoa.tenant_id = tu.tenant_id
              ), '[]'::json)
            ) ORDER BY tu.created_at DESC
          ) AS tenants
        FROM pusat.tenant_users tu
        WHERE tu.user_id = '${e}' AND tu.deleted_at IS NULL
        GROUP BY tu.user_id
      )
      SELECT json_build_object(
        'user', (
          SELECT json_build_object(
            'id', u.id,
            'role', u.role,
            'email', u.email,
            'email_confirmed_at', to_char(u.email_confirmed_at, 'YYYY-MM-DD HH24:MI:SS'),
            'invited_at', to_char(u.invited_at, 'YYYY-MM-DD HH24:MI:SS'),
            'confirmation_token', u.confirmation_token,
            'confirmation_sent_at', to_char(u.confirmation_sent_at, 'YYYY-MM-DD HH24:MI:SS'),
            'recovery_token', u.recovery_token,
            'recovery_sent_at', to_char(u.recovery_sent_at, 'YYYY-MM-DD HH24:MI:SS'),
            'email_change_token_new', u.email_change_token_new,
            'email_change', u.email_change,
            'email_change_sent_at', to_char(u.email_change_sent_at, 'YYYY-MM-DD HH24:MI:SS'),
            'last_sign_in_at', to_char(u.last_sign_in_at, 'YYYY-MM-DD HH24:MI:SS'),
            'raw_app_meta_data', u.raw_app_meta_data,
            'raw_user_meta_data', u.raw_user_meta_data,
            'is_super_admin', u.is_super_admin,
            'created_at', to_char(u.created_at, 'YYYY-MM-DD HH24:MI:SS'),
            'updated_at', to_char(u.updated_at, 'YYYY-MM-DD HH24:MI:SS'),
            'phone', u.phone,
            'phone_confirmed_at', to_char(u.phone_confirmed_at, 'YYYY-MM-DD HH24:MI:SS'),
            'phone_change', u.phone_change,
            'phone_change_token', u.phone_change_token,
            'phone_change_sent_at', to_char(u.phone_change_sent_at, 'YYYY-MM-DD HH24:MI:SS'),
            'confirmed_at', to_char(u.confirmed_at, 'YYYY-MM-DD HH24:MI:SS'),
            'email_change_token_current', u.email_change_token_current,
            'email_change_confirm_status', u.email_change_confirm_status,
            'banned_until', to_char(u.banned_until, 'YYYY-MM-DD HH24:MI:SS'),
            'reauthentication_token', u.reauthentication_token,
            'reauthentication_sent_at', to_char(u.reauthentication_sent_at, 'YYYY-MM-DD HH24:MI:SS'),
            'is_sso_user', u.is_sso_user,
            'deleted_at', to_char(u.deleted_at, 'YYYY-MM-DD HH24:MI:SS'),
            'is_anonymous', u.is_anonymous,
            'identities', null,
            'mfa_factors', null,
            'sessions', null,
            'one_time_tokens', null,
            'oauth_authorizations', null,
            'oauth_consents', null
          ) FROM user_data u
        ),
        'user_profile', (
          SELECT to_jsonb(up) || jsonb_build_object(
            'created_at', to_char(up.created_at, 'YYYY-MM-DD HH24:MI:SS'),
            'updated_at', to_char(up.updated_at, 'YYYY-MM-DD HH24:MI:SS')
          ) FROM pusat.user_profile up WHERE up.id = '${e}'
        ),
        'user_roles', COALESCE((SELECT roles FROM user_roles_agg), '[]'::json),
        'user_direct_permissions', COALESCE((SELECT permissions FROM direct_permissions_agg), '[]'::json),
        'tenant_members', COALESCE((SELECT tenants FROM user_tenants_agg), '[]'::json)
      );
    `}};new o;export{a as n,i as r,o as t};